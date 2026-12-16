import type { ArchiveController } from "../../archive/ArchiveController.ts";
import { departments, projects } from "../../data/projects.ts";
import type { Project } from "../../types/project.ts";

const githubIcon = `
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
     stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>
</svg>`;

// Los datos vienen de projects.ts, un archivo propio y de confianza
function template(project: Project): string {
  const department = departments.find((item) => item.id === project.category)!;
  const drawer = department.drawers.find((item) => item.id === project.drawer)!;
  const tags = project.technologies.map((tech) => `<li>${tech}</li>`).join("");
  const demo = project.demoUrl
    ? `<a class="sheet__demo" href="${project.demoUrl}" target="_blank" rel="noopener noreferrer">LIVE DEMO &nearr;</a>`
    : "";
  const repository = project.repositoryUrl
    ? `<a class="sheet__plate" href="${project.repositoryUrl}" target="_blank" rel="noopener noreferrer">
         ${githubIcon}<span>VIEW REPOSITORY</span>
       </a>`
    : "";

  return `
    <div class="sheet__body">
    <div class="sheet__bar">
      <button type="button" data-action="close">&larr; Return to Cabinet</button>
      <span class="sheet__nav">
        <button type="button" data-action="prev">&larr; Prev</button>
        <button type="button" data-action="next">Next &rarr;</button>
      </span>
    </div>
    <p class="sheet__tab">ARCHIVE REF. ${project.ref}</p>
    <div class="sheet__folder">
      <dl class="sheet__flap">
        <div><dt>Department</dt><dd>${department.label}</dd></div>
        <div><dt>Drawer</dt><dd>${drawer.label}</dd></div>
      </dl>
      <article class="sheet__paper">
        <h2 id="sheet-title" tabindex="-1">${project.name}</h2>
        <p>${project.description}</p>
        <h3>Technologies Used</h3>
        <ul class="sheet__tags">${tags}</ul>
        <div class="sheet__actions">${repository}${demo}</div>
      </article>
    </div>
    </div>`;
}

export function initSheet(sheet: HTMLDialogElement, controller: ArchiveController): void {
  let current: string | null = null;
  let fromKeyboard = false;

  controller.subscribe(() => {
    if (controller.selected === current) return;
    const previous = current;
    current = controller.selected;
    const project = projects.find((item) => item.id === current);

    if (!project) {
      sheet.close();
      sheet.replaceChildren();
      // El foco vuelve a la carpeta de donde salió la ficha
      if (fromKeyboard && previous) {
        document.querySelector<HTMLElement>(`[data-project="${previous}"]`)?.focus();
      }
      return;
    }

    sheet.innerHTML = template(project);
    if (!sheet.open) {
      fromKeyboard = document.activeElement?.hasAttribute("data-project") ?? false;
      sheet.showModal(); // bloquea la página de fondo
    }
    sheet.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true });
  });

  sheet.addEventListener("click", (event) => {
    // Clic en el fondo oscuro, fuera de la ficha
    if (event.target === sheet) {
      controller.close();
      return;
    }
    const action = (event.target as HTMLElement).closest("button")?.dataset.action;
    if (!action) return;
    if (action === "close") {
      controller.close();
      return;
    }
    const index = projects.findIndex((item) => item.id === current);
    const step = action === "next" ? 1 : -1;
    const target = projects[(index + step + projects.length) % projects.length];
    controller.open(target.drawer, target.id);
  });

  // Tecla Escape
  sheet.addEventListener("cancel", (event) => {
    event.preventDefault();
    controller.close();
  });

  // Si el navegador cierra la ventana por su cuenta, se actualiza el estado
  sheet.addEventListener("close", () => {
    if (sheet.open || !controller.selected) return;
    controller.close();
    if (controller.selected) sheet.showModal(); // un cajón se estaba moviendo
  });
}
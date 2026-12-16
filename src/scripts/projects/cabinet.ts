import { ArchiveController } from "../../archive/ArchiveController.ts";
import type { ArchiveScene } from "../../archive/ArchiveScene.ts";
import { departments, projects } from "../../data/projects.ts";
import { initSheet } from "./sheet.ts";

const host = document.querySelector<HTMLElement>("#archive-cabinet");
const sheet = document.querySelector<HTMLElement>("#folder-sheet");
const wideScreen = window.matchMedia("(min-width: 760px)");
let scene: ArchiveScene | null = null;
let loading = false;
const controller = new ArchiveController();

function createButton(text: string, onClick: () => void): HTMLButtonElement {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = text;
  button.addEventListener("click", onClick);
  return button;
}

// Botones HTML para usar el archivador con el teclado
function createControls(container: HTMLElement): void {
  const controls = document.createElement("div");
  controls.className = "cabinet__controls";

  const drawers = departments
    .flatMap((department) => department.drawers)
    .map((drawer) => ({
      id: drawer.id,
      button: createButton(drawer.label, () => controller.toggle(drawer.id)),
    }));
    const folders = projects.map((project) => {
    const button = createButton(`File ${project.ref}: ${project.name}`, () =>
      controller.select(project.id),
    );
    button.dataset.project = project.id; // para devolverle el foco
    return { project, button };
  });

  // Solo se ofrecen las carpetas del cajón abierto
  const sync = (): void => {
    drawers.forEach(({ id, button }) => {
      button.setAttribute("aria-expanded", String(controller.openDrawer === id));
    });
    folders.forEach(({ project, button }) => {
      button.hidden = controller.openDrawer !== project.drawer;
      button.setAttribute("aria-pressed", String(controller.selected === project.id));
    });
  };

  controller.subscribe(sync);
  sync();
  controls.append(...drawers.map((item) => item.button), ...folders.map((item) => item.button));
  container.append(controls);
  container.addEventListener("keydown", (event) => {
    if (event.key === "Escape") controller.close();
  });
}

// En pantallas estrechas no se descarga PixiJS: queda la lista
async function update(): Promise<void> {
  if (!host || loading) return;

  if (!wideScreen.matches) {
    scene?.destroy();
    scene = null;
    host.hidden = true;
    return;
  }
  if (scene) return;

  loading = true;
  try {
    const { ArchiveScene } = await import("../../archive/ArchiveScene.ts");
    host.hidden = false;
    const next = new ArchiveScene(host, controller);
    await next.init();
    scene = next;
  } catch (error) {
    host.hidden = true;
    console.warn("The cabinet could not start. The project list is still available.", error);
  } finally {
    loading = false;
  }
}

if (host) createControls(host);
if (sheet) initSheet(sheet, controller);
wideScreen.addEventListener("change", () => void update());
void update();
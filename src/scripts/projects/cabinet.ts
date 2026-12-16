import { ArchiveController } from "../../archive/ArchiveController.ts";
import type { ArchiveScene } from "../../archive/ArchiveScene.ts";
import { departments } from "../../data/projects.ts";

const host = document.querySelector<HTMLElement>("#archive-cabinet");
const wideScreen = window.matchMedia("(min-width: 760px)");
let scene: ArchiveScene | null = null;
let loading = false;
const controller = new ArchiveController();

// Botones HTML para abrir los cajones con el teclado
function createControls(container: HTMLElement): void {
  const controls = document.createElement("div");
  controls.className = "cabinet__controls";

  for (const drawer of departments.flatMap((department) => department.drawers)) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = drawer.label;
    button.setAttribute("aria-expanded", "false");
    button.addEventListener("click", () => controller.toggle(drawer.id));
    controller.subscribe(() => {
      button.setAttribute("aria-expanded", String(controller.openDrawer === drawer.id));
    });
    controls.append(button);
  }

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
wideScreen.addEventListener("change", () => void update());
void update();
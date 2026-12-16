import type { ArchiveController } from "../../archive/ArchiveController.ts";

type View = "cabinet" | "list";

// Muestra el archivador o la lista, nunca los dos a la vez
export function initViews(controller: ArchiveController) {
  const bar = document.querySelector<HTMLElement>("#view-bar");
  const cabinet = document.querySelector<HTMLElement>("#archive-cabinet");
  const list = document.querySelector<HTMLElement>("#list-view");
  const closeButton = document.querySelector<HTMLButtonElement>("#close-drawers");
  const buttons = document.querySelectorAll<HTMLButtonElement>("[data-view]");
  let selected: View = "cabinet";
  let available = false; // false en móvil o si PixiJS falla

  const render = (): void => {
    const view: View = available ? selected : "list";
    if (bar) bar.hidden = !available;
    if (cabinet) cabinet.hidden = view !== "cabinet";
    if (list) list.hidden = view !== "list";
    if (closeButton) {
      closeButton.hidden = view !== "cabinet";
      closeButton.disabled = controller.openDrawer === null;
    }
    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.view === view));
    });
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      selected = button.dataset.view as View;
      render();
    });
  });
  closeButton?.addEventListener("click", () => controller.close());
  controller.subscribe(render);
  render();

  return {
    setAvailable(value: boolean): void {
      available = value;
      render();
    },
  };
}
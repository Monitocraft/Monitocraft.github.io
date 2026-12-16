import type { ArchiveScene } from "../../archive/ArchiveScene.ts";

const host = document.querySelector<HTMLElement>("#archive-cabinet");
const wideScreen = window.matchMedia("(min-width: 760px)");
let scene: ArchiveScene | null = null;
let loading = false;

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
    const next = new ArchiveScene(host);
    await next.init();
    scene = next;
  } catch (error) {
    host.hidden = true;
    console.warn("The cabinet could not start. The project list is still available.", error);
  } finally {
    loading = false;
  }
}

wideScreen.addEventListener("change", () => void update());
void update();
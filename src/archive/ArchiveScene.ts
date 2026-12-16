import { Application } from "pixi.js";
import { AnimationController } from "./AnimationController.ts";
import type { ArchiveController } from "./ArchiveController.ts";
import { Cabinet } from "./Cabinet.ts";

const SLIDE_MS = 280;

export class ArchiveScene {
  private readonly app = new Application();
  private readonly animation = new AnimationController();
  private cabinet?: Cabinet;
  private observer?: ResizeObserver;
  private unsubscribe?: () => void;
  private width = 0;
  private openDrawer: string | null = null;

  constructor(
    private readonly host: HTMLElement,
    private readonly controller: ArchiveController,
  ) {}

  async init(): Promise<void> {
    // PixiJS dibuja el texto en el canvas: las fuentes deben estar listas
    await Promise.allSettled([
      document.fonts.load('600 18px "Instrument Sans"'),
      document.fonts.load('500 11px "Source Code Pro"'),
    ]);

    await this.app.init({
      width: this.host.clientWidth,
      height: 400, // draw() lo ajusta al alto real
      backgroundAlpha: 0,
      antialias: true,
      autoDensity: true,
      resolution: Math.min(window.devicePixelRatio, 2),
      autoStart: false, // solo se dibuja cuando algo cambia
    });

    this.app.canvas.setAttribute("aria-hidden", "true");
    this.app.canvas.style.touchAction = "auto"; // permite hacer scroll táctil
    this.host.appendChild(this.app.canvas);
    this.draw();
    this.observer = new ResizeObserver(() => this.draw());
    this.observer.observe(this.host);
    this.unsubscribe = this.controller.subscribe(() => {
      // Solo se anima el deslizamiento si cambió el cajón
      if (this.openDrawer !== this.controller.openDrawer) this.animate();
      else this.apply(1, this.drawers().map((drawer) => drawer.progress));
    });
  }

  private draw(): void {
    const width = this.host.clientWidth;
    if (width === 0 || width === this.width) return;
    this.width = width;

    this.animation.cancel();
    this.controller.busy = false;
    this.app.stage.removeChildren().forEach((child) => child.destroy({ children: true }));
    this.cabinet = new Cabinet(
      width,
      () => this.app.render(),
      (drawer) => this.controller.toggle(drawer),
      (project) => this.controller.select(project),
    );
    this.app.renderer.resize(width, this.cabinet.totalHeight);
    this.openDrawer = this.controller.openDrawer;
    this.app.stage.addChild(this.cabinet);
    this.apply(1, this.drawers().map((drawer) => drawer.progress));
  }

  private drawers() {
    return this.cabinet?.modules.flatMap((module) => module.drawers) ?? [];
  }

  // Mueve cada cajón desde su posición inicial hasta la que indica el estado
  private apply(t: number, from: number[]): void {
    this.drawers().forEach((drawer, i) => {
      const target = drawer.data.id === this.controller.openDrawer ? 1 : 0;
      drawer.progress = from[i] + (target - from[i]) * t;
      drawer.folders.forEach((folder) =>
        folder.setSelected(folder.project.id === this.controller.selected),
      );
    });
    this.cabinet?.modules.forEach((module) => module.layout());
    this.app.render();
  }

  private animate(): void {
    const from = this.drawers().map((drawer) => drawer.progress);
    this.openDrawer = this.controller.openDrawer;
    this.controller.busy = true;
    this.animation.run(
      SLIDE_MS,
      (t) => this.apply(t, from),
      () => (this.controller.busy = false),
    );
  }

  destroy(): void {
    this.animation.cancel();
    this.controller.busy = false;
    this.unsubscribe?.();
    this.observer?.disconnect();
    this.app.destroy(true, { children: true });
  }
}
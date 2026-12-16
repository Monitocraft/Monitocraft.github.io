import { Application } from "pixi.js";
import { Cabinet, cabinetHeight } from "./Cabinet.ts";

export class ArchiveScene {
  private readonly app = new Application();
  private observer?: ResizeObserver;
  private width = 0;

  constructor(private readonly host: HTMLElement) {}

  async init(): Promise<void> {
    // PixiJS dibuja el texto en el canvas: las fuentes deben estar listas
    await Promise.allSettled([
      document.fonts.load('600 18px "Instrument Sans"'),
      document.fonts.load('500 11px "Source Code Pro"'),
    ]);

    await this.app.init({
      width: this.host.clientWidth,
      height: cabinetHeight,
      backgroundAlpha: 0,
      antialias: true,
      autoDensity: true,
      resolution: Math.min(window.devicePixelRatio, 2),
      autoStart: false, // sin animaciones todavía: solo se dibuja al cambiar
    });

    this.host.appendChild(this.app.canvas);
    this.draw();
    this.observer = new ResizeObserver(() => this.draw());
    this.observer.observe(this.host);
  }

  private draw(): void {
    const width = this.host.clientWidth;
    if (width === 0 || width === this.width) return;
    this.width = width;

    this.app.stage.removeChildren().forEach((child) => child.destroy({ children: true }));
    this.app.renderer.resize(width, cabinetHeight);
    this.app.stage.addChild(new Cabinet(width));
    this.app.render();
  }

  destroy(): void {
    this.observer?.disconnect();
    this.app.destroy(true, { children: true });
  }
}
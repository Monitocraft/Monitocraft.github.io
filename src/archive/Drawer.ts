import { Container, Graphics, type Text } from "pixi.js";
import type { Drawer as DrawerData } from "../types/project.ts";
import { label, panel, screw } from "./parts.ts";
import { colors } from "./theme.ts";

export const DRAWER_SLOT = 64;
export const TRAY = 110; // cuánto sale un cajón abierto
const FRONT = 56;

export class Drawer extends Container {
  progress = 0; // 0 = cerrado, 1 = abierto
  private hovered = false;
  private readonly tray = new Graphics();
  private readonly trayText: Text;
  private readonly front = new Container();
  private readonly face = new Graphics();
  private readonly title: Text;

  constructor(
    readonly data: DrawerData,
    files: number,
    private readonly size: number,
    private readonly onHover: () => void,
    onSelect: () => void,
  ) {
    super();
    const count = `${files} ${files === 1 ? "FILE" : "FILES"}`;

    this.trayText = label(`${count} IN THIS DRAWER`, 11, colors.muted);
    this.trayText.anchor.set(0.5);
    this.trayText.position.set(size / 2, TRAY / 2);

    this.title = label(data.label, 14, colors.text, "sans");
    this.title.anchor.set(0, 0.5);
    this.title.position.set(21, FRONT / 2);

    const counter = label(count, 11, colors.muted);
    counter.anchor.set(1, 0.5);
    counter.position.set(size - 80, FRONT / 2);
    // En cajones estrechos se oculta para no pisar el nombre
    counter.visible = size >= 300;

    // El pivote centrado permite agrandar el frente al "salir"
    this.front.pivot.x = size / 2;
    this.front.x = size / 2;
    this.front.addChild(this.face, this.title, counter);
    this.front.eventMode = "static";
    this.front.cursor = "pointer";
    this.front.on("pointertap", onSelect);
    this.front.on("pointerover", () => this.setHover(true));
    this.front.on("pointerout", () => this.setHover(false));

    this.addChild(this.tray, this.trayText, this.front);
    this.update();
  }

  get slotHeight(): number {
    return DRAWER_SLOT + TRAY * this.progress;
  }

  // Redibuja según el avance y el cursor
  update(): void {
    const depth = TRAY * this.progress;
    const open = this.progress > 0.5;
    const active = open || this.hovered;

    this.tray.clear();
    if (depth > 1) {
      // Interior del cajón: fondo y paredes laterales con rieles
      this.tray.rect(0, 0, this.size, depth).fill(colors.plate);
      this.tray.rect(0, 0, this.size, Math.min(8, depth)).fill(colors.edgeDark);
      for (const x of [0, this.size - 8]) {
        this.tray.rect(x, 0, 8, depth).fill(colors.chassis);
        this.tray.rect(x + 3, 0, 2, depth).fill(colors.metal);
      }
    }
    this.trayText.alpha = this.progress;
    this.trayText.visible = this.progress > 0.05;

    this.front.y = depth;
    this.front.scale.x = 1 + 0.025 * this.progress;
    this.title.style.fill = open ? colors.orange : colors.text;

    const g = this.face.clear();
    g.rect(3, 5, this.size, FRONT).fill({ color: colors.edgeDark, alpha: 0.6 });
    panel(g, 0, 0, this.size, FRONT, active ? colors.chassis : colors.face);
    if (active) g.roundRect(0, 0, this.size, FRONT, 4).stroke({ width: 1, color: colors.orange });
    screw(g, 8, 8);
    screw(g, this.size - 8, 8);
    screw(g, 8, FRONT - 8);
    screw(g, this.size - 8, FRONT - 8);
    g.circle(this.size - 68, FRONT / 2, 3).fill(open ? colors.orange : colors.edgeLight);
    // Tirador metálico
    g.roundRect(this.size - 55, FRONT / 2 - 10, 36, 20, 3).fill(colors.edgeDark);
    g.roundRect(this.size - 49, FRONT / 2 - 3, 24, 6, 2).fill(open ? colors.orange : colors.metal);
  }

  private setHover(hovered: boolean): void {
    this.hovered = hovered;
    this.update();
    this.onHover();
  }
}
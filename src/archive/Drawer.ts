import { Container, Graphics } from "pixi.js";
import type { Drawer as DrawerData, Project } from "../types/project.ts";
import { Folder, FOLDER_HEIGHT } from "./Folder.ts";
import { label, panel, screw } from "./parts.ts";
import { colors } from "./theme.ts";

export const DRAWER_SLOT = 64;
const FRONT = 56;
const GAP = 8;
const SIDE_WALL = 14;
const MIN_FOLDER = 100;
const MAX_FOLDER = 180;
const ROW = FOLDER_HEIGHT + GAP;

function foldersPerRow(size: number): number {
  return Math.max(1, Math.floor((size - SIDE_WALL * 2 + GAP) / (MIN_FOLDER + GAP)));
}

// Cuánto debe salir un cajón para mostrar todas sus carpetas
export function trayHeight(files: number, size: number): number {
  return Math.ceil(files / foldersPerRow(size)) * ROW + 16;
}

export class Drawer extends Container {
  progress = 0; // 0 = cerrado, 1 = abierto
  readonly folders: Folder[];
  private hovered = false;
  private readonly depth: number;
  private readonly tray = new Graphics();
  private readonly contents = new Container();
  private readonly clip = new Graphics();
  private readonly front = new Container();
  private readonly face = new Graphics();
  private readonly title;

  constructor(
    readonly data: DrawerData,
    projects: Project[],
    private readonly size: number,
    private readonly requestRender: () => void,
    onSelect: () => void,
    onFolder: (project: string) => void,
  ) {
    super();
    const files = projects.length;
    const count = `${files} ${files === 1 ? "FILE" : "FILES"}`;
    this.depth = trayHeight(files, size);

    const columns = Math.min(foldersPerRow(size), files);
    const width = Math.min(MAX_FOLDER, (size - SIDE_WALL * 2 - GAP * (columns - 1)) / columns);
    this.folders = projects.map((project, i) => {
      const folder = new Folder(project, width, requestRender, () => onFolder(project.id));
      folder.position.set(
        SIDE_WALL + (i % columns) * (width + GAP),
        14 + Math.floor(i / columns) * ROW,
      );
      return folder;
    });
    this.contents.addChild(...this.folders);
    this.contents.mask = this.clip; // oculta lo que aún no ha salido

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

    this.addChild(this.tray, this.clip, this.contents, this.front);
    this.update();
  }

  get slotHeight(): number {
    return DRAWER_SLOT + this.depth * this.progress;
  }

  // Redibuja según el avance y el cursor
  update(): void {
    const depth = this.depth * this.progress;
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
    this.clip.clear().rect(0, 0, this.size, Math.max(depth, 1)).fill(0xffffff);
    this.contents.visible = this.progress > 0.05;
    this.contents.interactiveChildren = this.progress === 1;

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
    this.requestRender();
  }
}
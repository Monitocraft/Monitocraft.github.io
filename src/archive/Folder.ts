import { Container, Graphics, type DestroyOptions, type Text } from "pixi.js";
import type { Project } from "../types/project.ts";
import { AnimationController } from "./AnimationController.ts";
import { label } from "./parts.ts";
import { colors } from "./theme.ts";

export const FOLDER_HEIGHT = 92;
const TAB = 14;
const LIFT = 6;
const LIFT_MS = 180;

export class Folder extends Container {
  private hovered = false;
  private selected = false;
  private lift = 0; // 0 = en reposo, 1 = adelantada
  private readonly animation = new AnimationController();
  private readonly card = new Container();
  private readonly back = new Graphics();
  private readonly title: Text;

  constructor(
    readonly project: Project,
    private readonly size: number,
    private readonly requestRender: () => void,
    onSelect: () => void,
  ) {
    super();

    this.title = label(project.name, 12, colors.folderText, "sans");
    this.title.style.wordWrap = true;
    this.title.style.wordWrapWidth = size - 16;
    this.title.position.set(8, TAB + 10);

    const reference = label(`REF. ${project.ref}`, 10, colors.folderText);
    reference.position.set(8, FOLDER_HEIGHT - 20);

    this.card.addChild(this.back, this.title, reference);
    this.addChild(this.card);

    this.eventMode = "static";
    this.cursor = "pointer";
    this.on("pointertap", onSelect);
    this.on("pointerover", () => this.setHover(true));
    this.on("pointerout", () => this.setHover(false));
    this.draw();
  }

  setSelected(selected: boolean): void {
    if (selected === this.selected) return;
    this.selected = selected;
    this.move();
  }

  private setHover(hovered: boolean): void {
    this.hovered = hovered;
    this.move();
  }

  private draw(): void {
    const active = this.hovered || this.selected;
    const fill = active ? colors.folderActive : colors.folder;
    const tab = Math.min(56, this.size / 2);
    const g = this.back.clear();

    // Silueta con pestaña
    g.poly([0, TAB, 0, 4, 4, 0, tab, 0, tab + 10, TAB, this.size, TAB,
      this.size, FOLDER_HEIGHT, 0, FOLDER_HEIGHT])
      .fill(fill)
      .stroke({ width: 1, color: active ? colors.orange : colors.edgeDark });
    // Textura de cartón
    for (let y = TAB + 6; y < FOLDER_HEIGHT - 4; y += 6) {
      g.rect(3, y, this.size - 6, 1).fill({ color: colors.text, alpha: 0.03 });
    }
    g.rect(8, 6, tab - 16, 3).fill(this.selected ? colors.orange : colors.folderText);
  }

  private move(): void {
    this.draw();
    const from = this.lift;
    const to = this.hovered || this.selected ? 1 : 0;
    this.animation.run(
      LIFT_MS,
      (t) => {
        this.lift = from + (to - from) * t;
        this.card.y = -LIFT * this.lift;
        this.requestRender();
      },
      () => {},
    );
  }

  override destroy(options?: DestroyOptions): void {
    this.animation.cancel();
    super.destroy(options);
  }
}
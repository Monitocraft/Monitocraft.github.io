import { Container, Graphics } from "pixi.js";
import type { Department } from "../types/project.ts";
import { label, panel, screw } from "./parts.ts";
import { colors } from "./theme.ts";

const PAD = 13;
const HEADER = 72;
const PLINTH = 34;
const SLOT = 64; // alto reservado por cajón

export function moduleHeight(drawerSlots: number): number {
  return PAD + HEADER + PAD + drawerSlots * SLOT + PAD + PLINTH;
}

export class DepartmentModule extends Container {
  constructor(
    department: Department,
    index: number,
    files: number,
    width: number,
    drawerSlots: number,
  ) {
    super();
    const height = moduleHeight(drawerSlots);
    const inner = width - PAD * 2;
    const bayY = PAD + HEADER + PAD;
    const bayHeight = drawerSlots * SLOT;

    const g = new Graphics();
    panel(g, 0, 0, width, height, colors.face);

    // Acero cepillado
    for (let y = 6; y < height - 4; y += 4) {
      g.rect(2, y, width - 4, 1).fill({ color: colors.text, alpha: 0.012 });
    }

    // Placa del departamento
    panel(g, PAD, PAD, inner, HEADER, colors.plate);
    screw(g, PAD + 9, PAD + 9);
    screw(g, PAD + inner - 9, PAD + 9);
    screw(g, PAD + 9, PAD + HEADER - 9);
    screw(g, PAD + inner - 9, PAD + HEADER - 9);
    g.circle(PAD + inner - 24, PAD + HEADER / 2, 4).fill(colors.orange);

    // Hueco con los rieles donde irán los cajones
    g.rect(PAD, bayY, inner, bayHeight).fill(colors.recess);
    g.rect(PAD, bayY, inner, 5).fill({ color: colors.edgeDark, alpha: 0.9 });
    for (const x of [PAD + 8, PAD + inner - 12]) {
      g.rect(x, bayY + 8, 4, bayHeight - 16).fill(colors.edgeLight);
      for (let y = bayY + 16; y < bayY + bayHeight - 12; y += 16) {
        g.circle(x + 2, y, 1).fill(colors.edgeDark);
      }
    }

    g.rect(width - PAD - 21, height - PLINTH / 2 - 1, 21, 3).fill(colors.orange);
    this.addChild(g);

    const code = label(`DEPARTMENT 0${index + 1}`, 11, colors.orange);
    code.position.set(PAD + 21, PAD + 16);
    const name = label(department.label.toUpperCase(), 18, colors.text, "sans");
    name.position.set(PAD + 21, PAD + 36);
    const count = label(`${files} FILES`, 11, colors.muted);
    count.anchor.set(1, 0.5);
    count.position.set(PAD + inner - 36, PAD + 21);
    const drawers = label(`ARCHIVE · ${department.drawers.length} DRAWERS`, 11, colors.muted);
    drawers.anchor.set(0, 0.5);
    drawers.position.set(PAD, height - PLINTH / 2);
    this.addChild(code, name, count, drawers);
  }
}
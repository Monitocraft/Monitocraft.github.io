import { Container, Graphics } from "pixi.js";
import type { Department, DrawerId, Project } from "../types/project.ts";
import { Drawer } from "./Drawer.ts";
import { label, panel, screw } from "./parts.ts";
import { colors } from "./theme.ts";

const PAD = 13;
const HEADER = 72;
const PLINTH = 34;

export function moduleHeight(bay: number): number {
  return PAD + HEADER + PAD + bay + PAD + PLINTH;
}

// Ancho de un cajón según el ancho del módulo
export function drawerWidth(moduleWidth: number): number {
  return moduleWidth - PAD * 2 - 36;
}

export class DepartmentModule extends Container {
  readonly drawers: Drawer[];
  private readonly bayY = PAD + HEADER + PAD;

  constructor(
    department: Department,
    index: number,
    projects: Project[],
    width: number,
    bay: number,
    requestRender: () => void,
    onSelect: (drawer: DrawerId) => void,
    onFolder: (project: string) => void,
  ) {
    super();
    const height = moduleHeight(bay);
    const inner = width - PAD * 2;
    const bayY = this.bayY;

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
    g.circle(PAD + inner - 24, PAD + 21, 4).fill(colors.orange);

    // Hueco con los rieles de los cajones
    g.rect(PAD, bayY, inner, bay).fill(colors.recess);
    g.rect(PAD, bayY, inner, 5).fill({ color: colors.edgeDark, alpha: 0.9 });
    for (const x of [PAD + 8, PAD + inner - 12]) {
      g.rect(x, bayY + 8, 4, bay - 16).fill(colors.edgeLight);
      for (let y = bayY + 16; y < bayY + bay - 12; y += 16) {
        g.circle(x + 2, y, 1).fill(colors.edgeDark);
      }
    }

    g.rect(width - PAD - 21, height - PLINTH / 2 - 1, 21, 3).fill(colors.orange);
    this.addChild(g);

    const code = label(`DEPARTMENT 0${index + 1}`, 11, colors.orange);
    code.position.set(PAD + 21, PAD + 16);
    const name = label(department.label.toUpperCase(), 18, colors.text, "sans");
    name.position.set(PAD + 21, PAD + 36);
    const count = label(`${projects.length} FILES`, 11, colors.muted);
    count.anchor.set(1, 0.5);
    count.position.set(PAD + inner - 36, PAD + 21);
    const summary = label(`ARCHIVE · ${department.drawers.length} DRAWERS`, 11, colors.muted);
    summary.anchor.set(0, 0.5);
    summary.position.set(PAD, height - PLINTH / 2);
    this.addChild(code, name, count, summary);

    this.drawers = department.drawers.map((data) => {
      const files = projects.filter((item) => item.drawer === data.id);
      const drawer = new Drawer(
        data,
        files,
        drawerWidth(width),
        requestRender,
        () => onSelect(data.id),
        onFolder,
      );
      drawer.x = PAD + 18;
      return drawer;
    });
    this.addChild(...this.drawers);
    this.layout();
  }

  // Al abrirse un cajón, empuja hacia abajo los siguientes
  layout(): void {
    let y = this.bayY + 4;
    for (const drawer of this.drawers) {
      drawer.update();
      drawer.y = y;
      y += drawer.slotHeight;
    }
  }
}
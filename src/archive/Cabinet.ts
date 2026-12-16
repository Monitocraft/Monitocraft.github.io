import { Container, Graphics } from "pixi.js";
import { departments, projects } from "../data/projects.ts";
import type { DrawerId } from "../types/project.ts";
import { DepartmentModule, moduleHeight } from "./DepartmentModule.ts";
import { screw } from "./parts.ts";
import { colors } from "./theme.ts";

const HOOD = 21;
const SIDE = 34;
const FRAME = 8;
const BASE = 13;

// El mueble crece según el departamento con más cajones
const drawerSlots = Math.max(...departments.map((item) => item.drawers.length));

export const cabinetHeight = HOOD + FRAME * 2 + moduleHeight(drawerSlots) + BASE;

export class Cabinet extends Container {
  readonly modules: DepartmentModule[] = [];

  constructor(width: number, onHover: () => void, onSelect: (drawer: DrawerId) => void) {
    super();
    const front = width - SIDE;
    const body = moduleHeight(drawerSlots) + FRAME * 2;
    const bottom = HOOD + body;

    const g = new Graphics();
    // Tapa y lateral en perspectiva
    g.poly([0, HOOD, SIDE, 0, width, 0, front, HOOD]).fill(colors.edgeLight);
    g.poly([front, HOOD, width, 0, width, bottom - HOOD, front, bottom]).fill(colors.plate);
    for (let i = 0; i < 3; i++) {
      g.rect(front + 9, HOOD + body / 2 + i * 9, SIDE - 18, 3).fill(colors.edgeDark);
    }
    // Frente y patas
    g.rect(0, HOOD, front, body).fill(colors.chassis).stroke({ width: 1, color: colors.edgeLight });
    for (const x of [21, front - 55]) {
      g.rect(x, bottom, 34, BASE).fill(colors.edgeDark);
    }
    screw(g, 4, HOOD + 4);
    screw(g, front - 4, HOOD + 4);
    screw(g, 4, bottom - 4);
    screw(g, front - 4, bottom - 4);
    this.addChild(g);

    const moduleWidth = (front - FRAME * 3) / departments.length;
    departments.forEach((department, index) => {
      const module = new DepartmentModule(
        department,
        index,
        projects.filter((item) => item.category === department.id),
        moduleWidth,
        drawerSlots,
        onHover,
        onSelect,
      );
      module.position.set(FRAME + index * (moduleWidth + FRAME), HOOD + FRAME);
      this.addChild(module);
      this.modules.push(module);
    });
  }
}
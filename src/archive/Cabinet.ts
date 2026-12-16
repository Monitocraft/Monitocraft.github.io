import { Container, Graphics } from "pixi.js";
import { departments, projects } from "../data/projects.ts";
import type { DrawerId } from "../types/project.ts";
import { DepartmentModule, drawerWidth, moduleHeight } from "./DepartmentModule.ts";
import { DRAWER_SLOT, trayHeight } from "./Drawer.ts";
import { screw } from "./parts.ts";
import { colors } from "./theme.ts";

const HOOD = 21;
const SIDE = 34;
const FRAME = 8;
const BASE = 13;

// El mueble crece según el departamento con más cajones
const drawerSlots = Math.max(...departments.map((item) => item.drawers.length));
const allDrawers = departments.flatMap((item) => item.drawers);

export class Cabinet extends Container {
  readonly modules: DepartmentModule[] = [];
  readonly totalHeight: number;

  constructor(
    width: number,
    requestRender: () => void,
    onSelect: (drawer: DrawerId) => void,
    onFolder: (project: string) => void,
  ) {
    super();
    const front = width - SIDE;
    const moduleWidth = (front - FRAME * 3) / departments.length;
    // Espacio para los cajones cerrados más el que más sale al abrirse
    const tray = Math.max(
      ...allDrawers.map((drawer) =>
        trayHeight(
          projects.filter((item) => item.drawer === drawer.id).length,
          drawerWidth(moduleWidth),
        ),
      ),
    );
    const bay = drawerSlots * DRAWER_SLOT + tray;
    const body = moduleHeight(bay) + FRAME * 2;
    const bottom = HOOD + body;
    this.totalHeight = bottom + BASE;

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

    departments.forEach((department, index) => {
      const module = new DepartmentModule(
        department,
        index,
        projects.filter((item) => item.category === department.id),
        moduleWidth,
        bay,
        requestRender,
        onSelect,
        onFolder,
      );
      module.position.set(FRAME + index * (moduleWidth + FRAME), HOOD + FRAME);
      this.addChild(module);
      this.modules.push(module);
    });
  }
}
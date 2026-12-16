import type { DrawerId } from "../types/project.ts";

// Estados: cerrado, cajón abierto y carpeta seleccionada
export class ArchiveController {
  openDrawer: DrawerId | null = null;
  selected: string | null = null; // id del proyecto
  busy = false; // true mientras un cajón se mueve
  private readonly listeners = new Set<() => void>();

  toggle(drawer: DrawerId): void {
    this.set(this.openDrawer === drawer ? null : drawer, null);
  }

  select(project: string): void {
    this.set(this.openDrawer, this.selected === project ? null : project);
  }

  // Abre una carpeta concreta, aunque esté en otro cajón
  open(drawer: DrawerId, project: string): void {
    this.set(drawer, project);
  }

  // Primero suelta la carpeta; después cierra el cajón
  close(): void {
    this.set(this.selected ? this.openDrawer : null, null);
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private set(drawer: DrawerId | null, selected: string | null): void {
    if (this.busy || (drawer === this.openDrawer && selected === this.selected)) return;
    this.openDrawer = drawer;
    this.selected = selected;
    this.listeners.forEach((listener) => listener());
  }
}
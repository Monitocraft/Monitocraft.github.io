import type { DrawerId } from "../types/project.ts";

// Guarda qué cajón está abierto y avisa cuando cambia
export class ArchiveController {
  openDrawer: DrawerId | null = null;
  busy = false; // true mientras un cajón se mueve
  private readonly listeners = new Set<() => void>();

  toggle(drawer: DrawerId): void {
    this.set(this.openDrawer === drawer ? null : drawer);
  }

  close(): void {
    this.set(null);
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private set(drawer: DrawerId | null): void {
    if (this.busy || drawer === this.openDrawer) return;
    this.openDrawer = drawer;
    this.listeners.forEach((listener) => listener());
  }
}
// Ejecuta una animación a la vez con requestAnimationFrame
export class AnimationController {
  private frame = 0;
  private readonly reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  run(duration: number, update: (progress: number) => void, done: () => void): void {
    this.cancel();

    if (this.reducedMotion.matches) {
      update(1);
      done();
      return;
    }

    const start = performance.now();
    const step = (now: number): void => {
      const t = Math.min(Math.max((now - start) / duration, 0), 1);
      update(1 - (1 - t) ** 4); // frenado mecánico
      if (t < 1) this.frame = requestAnimationFrame(step);
      else done();
    };
    this.frame = requestAnimationFrame(step);
  }

  cancel(): void {
    cancelAnimationFrame(this.frame);
  }
}
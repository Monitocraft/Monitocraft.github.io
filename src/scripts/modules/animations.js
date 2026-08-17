/* ==========================================================================
   ANIMATIONS
   Anima con un fade-up los bloques marcados con [data-animate], y con un
   fade simple (con stagger) las tarjetas de Skills y Projects. Respeta la
   preferencia de "reduced motion" del sistema operativo del usuario.
   ========================================================================== */

const revealEls = document.querySelectorAll(
  "[data-animate], .skill-card, .project-card"
);

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

export function initAnimations() {
  // Stagger: cada tarjeta se anima un poco después que la anterior
  // (se reinicia cada 6, para que las filas del grid se sientan parejas)
  document
    .querySelectorAll(".skill-card, .project-card")
    .forEach((card, index) => {
      card.style.setProperty("--reveal-delay", `${(index % 6) * 60}ms`);
    });

  // Si el usuario prefiere menos movimiento, se muestra todo de una vez,
  // sin animación ni observer.
  if (prefersReducedMotion) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -10% 0px",
    }
  );

  revealEls.forEach((el) => observer.observe(el));
}

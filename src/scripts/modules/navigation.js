/* ==========================================================================
   NAVIGATION
   El sitio es multi-página: cada sección vive en su propio .html. Este
   módulo resalta en el navbar el link de la página en la que estás,
   leyendo el atributo data-page del <body> (definido en cada .html)
   y comparándolo con el data-nav de cada link.
   ========================================================================== */

// Marca en el menú la página actual
export function initNavigation() {
  const currentPage = document.body.dataset.page;

  document.querySelectorAll(".navbar__link").forEach((link) => {
    const isActive = link.dataset.nav === currentPage;
    link.classList.toggle("is-active", isActive);
    if (isActive) link.setAttribute("aria-current", "page");
  });
}

/* ==========================================================================
   NAVIGATION
   El sitio es multi-página: cada sección vive en su propio .html. Este
   módulo resalta en el navbar el link de la página en la que estás,
   leyendo el atributo data-page del <body> (definido en cada .html)
   y comparándolo con el data-nav de cada link.
   ========================================================================== */

export function initNavigation() {
  const currentPage = document.body.dataset.page;
  const navLinks = document.querySelectorAll(".navbar__link");

  navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.dataset.nav === currentPage);
  });
}

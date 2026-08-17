/* ==========================================================================
   MAIN.JS
   Punto de entrada de todo el JavaScript. Aquí se importan e inicializan
   los módulos de src/scripts/modules/:
     - navigation.js   → resalta la sección activa en el navbar
     - search-filter.js → búsqueda/filtro dinámico de proyectos
     - animations.js    → animaciones al hacer scroll
   ========================================================================== */

// Marca que el JS cargó correctamente: algunas animaciones en CSS dependen
// de esta clase (ver base/animations.css) para no ocultar contenido si el
// JS llegara a fallar.
document.documentElement.classList.add("js-ready");

// --- Año dinámico en el footer ---
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// --- Sección Projects: la búsqueda filtra las tarjetas ya presentes en el HTML ---
import { initSearchFilter } from "./modules/search-filter.js";

initSearchFilter();

// --- Navegación: resalta la sección activa en el navbar ---
import { initNavigation } from "./modules/navigation.js";

initNavigation();

// --- Animaciones: fade-up de bloques y fade escalonado de tarjetas al hacer scroll ---
import { initAnimations } from "./modules/animations.js";

initAnimations();

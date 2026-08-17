/* ==========================================================================
   SEARCH-FILTER
   Filtra las tarjetas de .project-card en vivo, según lo que se escriba
   en el input de búsqueda. Compara contra nombre, descripción y lenguaje
   (guardados en data-attributes por render-projects.js).
   ========================================================================== */

const searchInput = document.getElementById("projects-search");
const grid = document.getElementById("projects-grid");
const emptyState = document.getElementById("projects-empty");

export function initSearchFilter() {
  if (!searchInput || !grid) return;

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    const cards = grid.querySelectorAll(".project-card");
    let visibleCount = 0;

    cards.forEach((card) => {
      const matches =
        card.dataset.name.includes(query) ||
        card.dataset.description.includes(query) ||
        card.dataset.language.includes(query);

      card.style.display = matches ? "" : "none";
      if (matches) visibleCount++;
    });

    if (emptyState) {
      emptyState.hidden = visibleCount !== 0;
      emptyState.textContent = "No projects match your search.";
    }
  });
}

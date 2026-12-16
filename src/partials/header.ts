import { logo } from "./logo.ts";

export const header = `
<a href="#content" class="skip-link">Skip to content</a>
<header class="navbar">
  <div class="navbar__container">
    <a href="/index.html" class="brand">${logo}</a>
    <nav class="navbar__links" aria-label="Primary">
      <a href="/index.html" class="navbar__link" data-nav="home">Home</a>
      <a href="/projects.html" class="navbar__link" data-nav="projects">Projects</a>
      <a href="/contact.html" class="navbar__link" data-nav="contact">Contact</a>
      <a href="/assets/cv/Andrew-Acosta-CV.pdf" class="navbar__resume" download>Resume</a>
    </nav>
  </div>
</header>`;
import { logo } from "./logo.ts";

export const footer = `
<footer class="footer">
  <div class="footer__container">
    <div class="footer__top">
      <div class="footer__about">
        <a href="/index.html" class="brand">${logo}</a>
        <p>Software Development and Management student building practical, real-world solutions.</p>
      </div>
      <nav class="footer__links" aria-label="Footer">
        <a href="/index.html">Home</a>
        <a href="/projects.html">Projects</a>
        <a href="/contact.html">Contact</a>
      </nav>
      <div class="footer__links footer__links--social">
        <a href="https://github.com/Monitocraft" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="mailto:andrewsacosta.aa@gmail.com">andrewsacosta.aa@gmail.com</a>
      </div>
    </div>
    <div class="footer__bottom">
      <span>&copy; <span id="year"></span> Monitocraft &middot; Andrew Acosta</span>
      <span class="mono">ENGINEERED IN GRAPHITE &amp; BURNT ORANGE</span>
    </div>
  </div>
</footer>`;
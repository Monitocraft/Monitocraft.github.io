import { defineConfig, type Plugin } from "vite";
import { header } from "./src/partials/header.ts";
import { footer } from "./src/partials/footer.ts";
import { projectList } from "./src/partials/project-list.ts";

// Inserta los bloques compartidos en cada HTML
function sharedLayout(): Plugin {
  return {
    name: "shared-layout",
    transformIndexHtml: {
      order: "pre",
      handler: (html) =>
        html
          .replace("<!-- header -->", header)
          .replace("<main>", '<main id="content" tabindex="-1">')
          .replace("<!-- footer -->", footer)
          .replace("<!-- project-list -->", projectList),
    },
  };
}

export default defineConfig({
  base: "/",
  plugins: [sharedLayout()],
  build: {
    rollupOptions: {
      input: {
        home: "index.html",
        about: "about.html",
        skills: "skills.html",
        projects: "projects.html",
        contact: "contact.html",
      },
    },
  },
});
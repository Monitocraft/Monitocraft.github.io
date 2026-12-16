import { defineConfig, type Plugin } from "vite";
import { header } from "./src/partials/header.ts";
import { footer } from "./src/partials/footer.ts";

// Inserta el menú y el footer en cada HTML
function sharedLayout(): Plugin {
  return {
    name: "shared-layout",
    transformIndexHtml: {
      order: "pre",
      handler: (html) =>
        html.replace("<!-- header -->", header).replace("<!-- footer -->", footer),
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
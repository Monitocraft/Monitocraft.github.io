import { defineConfig } from "vite";

export default defineConfig({
  base: "/",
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
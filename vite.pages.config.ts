import { defineConfig } from "vite";

// GitHub Pages' legacy branch deployment serves /docs (or the repository root).
// Keep the normal dist/ build for desktop and local previews, but publish a
// compiled static site from docs/ when using Deploy from a branch.
export default defineConfig({
  root: ".",
  base: "./",
  build: {
    outDir: "docs",
    // Keep docs/SADE-ROADMAP.md and other hand-written documentation.
    emptyOutDir: false,
  },
});

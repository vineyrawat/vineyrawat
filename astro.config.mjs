// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
// The Pages workflow passes --site and --base from the repo's GitHub Pages settings,
// so these values only apply to local builds.
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  site: "https://vinay-rawat.dev",
  markdown: {
    shikiConfig: {
      theme: "github-dark",
    },
  },
});

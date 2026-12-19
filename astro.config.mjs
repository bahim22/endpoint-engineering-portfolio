import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// GitHub Pages project-site configuration. Update `site` if hosting changes.
export default defineConfig({
  site: "https://bahim22.github.io",
  base: "/endpoint-engineering-portfolio",
  integrations: [],
  vite: {
    plugins: [tailwindcss()],
  },
});

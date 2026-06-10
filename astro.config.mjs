// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  // Canonical production URL (used for sitemap, canonical links, OG tags).
  // The site is served at the domain root via a custom domain on GitHub Pages.
  site: "https://microalgaemuseum.com",
});

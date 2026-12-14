import { defineConfig } from "astro/config";
import rehypeSections from "./tools/rehype-sections.mjs";
import rehypeBase from "./tools/rehype-base.mjs";
import { BASE, SITE } from "./src/lib/siteBase.mjs";

// Static HTML only. No adapter, no analytics, no server.
// Served as a GitHub Pages project site under BASE.
export default defineConfig({
  site: SITE,
  base: BASE,
  output: "static",
  compressHTML: true,
  markdown: {
    rehypePlugins: [rehypeSections, rehypeBase],
  },
});

import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import rehypeSections from "./tools/rehype-sections.mjs";
import rehypeBase from "./tools/rehype-base.mjs";

// Static HTML only. No adapter, no analytics, no server.
//
// Hosting: GitHub Pages (main) and Netlify (backup) both serve the site at the root
// of https://wildnatureguide.com. SITE_URL / BASE_PATH can override these without
// editing this file. An empty BASE_PATH means the site root.
export default defineConfig({
  site: process.env.SITE_URL || "https://wildnatureguide.com",
  base: process.env.BASE_PATH || "/",
  output: "static",
  compressHTML: true,
  integrations: [
    sitemap({
      // Elsa's private writing desk stays reachable at /write/ but is not listed for search engines.
      filter: (page) => !/\/write\/?$/.test(page),
    }),
  ],
  markdown: {
    rehypePlugins: [rehypeSections, rehypeBase],
  },
});

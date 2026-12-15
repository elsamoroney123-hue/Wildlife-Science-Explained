import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import rehypeSections from "./tools/rehype-sections.mjs";
import rehypeBase from "./tools/rehype-base.mjs";

// Static HTML only. No adapter, no analytics, no server.
//
// Hosting: Netlify (backup) serves the site at the root, so site = Netlify URL and base = "/".
// GitHub Pages (main) serves it under /Wildlife-Science-Explained/, so for that build set:
//   site: "https://elsamoroney123-hue.github.io", base: "/Wildlife-Science-Explained"
// (the repo already carries its own base-path edits; apply them as a diff).
// SITE_URL / BASE_PATH environment variables can override these without editing this file.
export default defineConfig({
  site: process.env.SITE_URL ?? "https://oxon-wildlife-blog.netlify.app",
  base: process.env.BASE_PATH ?? "/",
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

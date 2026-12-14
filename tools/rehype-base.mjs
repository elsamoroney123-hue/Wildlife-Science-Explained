/**
 * Rewrites root-relative URLs in rendered markdown (links and injected photo srcs)
 * so they include the GitHub Pages base path. Runs after rehype-sections.
 */
import { prefixBase } from "../src/lib/siteBase.mjs";

const URL_PROPS = new Set(["href", "src", "poster", "data-lb-src", "dataLbSrc"]);

function rewriteValue(value) {
  if (typeof value !== "string") return value;
  return prefixBase(value);
}

function walk(node) {
  if (!node || typeof node !== "object") return;
  if (node.type === "element" && node.properties) {
    for (const key of Object.keys(node.properties)) {
      if (!URL_PROPS.has(key)) continue;
      node.properties[key] = rewriteValue(node.properties[key]);
    }
  }
  if (node.type === "raw" && typeof node.value === "string") {
    node.value = node.value.replace(
      /\b(href|src|poster|data-lb-src)=(["'])(\/[^"']*)\2/g,
      (_match, attr, quote, url) => `${attr}=${quote}${prefixBase(url)}${quote}`,
    );
  }
  for (const child of node.children || []) walk(child);
}

export default function rehypeBase() {
  return (tree) => {
    walk(tree);
  };
}

/**
 * Adds the site base path to root-relative links and images that come from Markdown
 * (library shelves, post bodies, section photos), so they work under /Wildlife-Science-Explained/ on GitHub Pages.
 */
const base = (process.env.BASE_PATH ?? "/").replace(/\/$/, "");

/** Page links (no file extension) get a trailing slash, to match the folder-style URLs in the sitemap. */
function slash(path) {
  const m = path.match(/^([^?#]*)(.*)$/);
  const p = m ? m[1] : path;
  if (p === "" || p.endsWith("/") || /\.[A-Za-z0-9]+$/.test(p.split("/").pop() ?? "")) return path;
  return p + "/" + (m ? m[2] : "");
}

function fix(value) {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//")) return value;
  if (base && (value === base || value.startsWith(base + "/"))) return slash(value);
  return slash(base + value);
}

function walk(node) {
  if (node.properties) {
    for (const key of Object.keys(node.properties)) {
      if (!["href", "src"].includes(key) && !/^data.*src$/i.test(key)) continue;
      if (key in node.properties) node.properties[key] = fix(node.properties[key]);
    }
  }
  for (const child of node.children ?? []) walk(child);
}

export default function rehypeBase() {
  return (tree) => {
    if (base) walk(tree);
  };
}

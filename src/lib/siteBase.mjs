/** GitHub Pages project site. BASE_URL in the built site is this path with a trailing slash. */
export const SITE = "https://elsamoroney123-hue.github.io";
export const BASE = "/Wildlife-Science-Explained";

/**
 * Prefix a site-root path (`/blog`, `/art-x.webp`) with the configured base.
 * Leaves hashes, queries, and absolute or protocol-relative URLs alone.
 * @param {string} path
 * @param {string} [base]
 */
export function prefixBase(path, base = BASE) {
  if (path == null || path === "") return path;
  const value = String(path);
  if (
    /^[a-z][a-z0-9+.-]*:/i.test(value) ||
    value.startsWith("//") ||
    value.startsWith("#") ||
    value.startsWith("?")
  ) {
    return value;
  }
  const normalized = base.endsWith("/") ? base : `${base}/`;
  if (value === normalized || value.startsWith(normalized)) return value;
  // A configured base of "/" means the site is served from the domain root.
  if (normalized === "/") return value.startsWith("/") ? value : `/${value}`;
  const rest = value.startsWith("/") ? value.slice(1) : value;
  return `${normalized}${rest}`;
}

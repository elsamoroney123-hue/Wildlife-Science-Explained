/**
 * Prefix an internal path or asset with the site base.
 * Base is "/" on the custom domain, Netlify, and in staging,
 * so every internal link and asset should go through this helper.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  if (/^(https?:)?\/\//.test(path) || path.startsWith("#") || path.startsWith("mailto:")) return path;
  return addSlash(base + (path.startsWith("/") ? path : "/" + path));
}

/**
 * Pages are served as folders, so give page links a trailing slash (the form search engines list in the sitemap).
 * Files (anything with an extension), queries and #anchors are left alone.
 */
export function addSlash(path: string): string {
  const m = path.match(/^([^?#]*)(.*)$/);
  const p = m ? m[1] : path;
  const rest = m ? m[2] : "";
  if (p === "" || p.endsWith("/") || /\.[A-Za-z0-9]+$/.test(p.split("/").pop() ?? "")) return path;
  return p + "/" + rest;
}

/** Public profiles and contact details shown on the About page and in the footer. */
export const social = {
  tiktok: { label: "TikTok", handle: "@elsa_4892", url: "https://www.tiktok.com/@elsa_4892" },
  youtube: { label: "YouTube", handle: "@elsamoroney", url: "https://www.youtube.com/@elsamoroney" },
  etsy: { label: "Etsy shop", handle: "Studio of Things", url: "https://studioofthings.etsy.com" },
  substack: { label: "Substack", handle: "Wild Nature Guide", url: "https://elsamoroney.substack.com" },
};

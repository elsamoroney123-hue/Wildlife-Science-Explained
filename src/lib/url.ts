/**
 * Prefix an internal path or asset with the site base.
 * Base is "/" on Netlify and in staging, and "/Wildlife-Science-Explained/" on GitHub Pages,
 * so every internal link and asset should go through this helper.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  if (/^(https?:)?\/\//.test(path) || path.startsWith("#") || path.startsWith("mailto:")) return path;
  return base + (path.startsWith("/") ? path : "/" + path);
}

/** Public profiles and contact details shown on the About page and in the footer. */
export const social = {
  tiktok: { label: "TikTok", handle: "@elsa_4892", url: "https://www.tiktok.com/@elsa_4892" },
  youtube: { label: "YouTube", handle: "@elsamoroney", url: "https://www.youtube.com/@elsamoroney" },
  etsy: { label: "Etsy shop", handle: "Studio of Things", url: "https://studioofthings.etsy.com" },
};

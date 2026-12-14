import { prefixBase } from "./siteBase.mjs";

/** Prefix a root-relative URL with Astro's configured base (`import.meta.env.BASE_URL`). */
export function withBase(path: string): string {
  return prefixBase(path, import.meta.env.BASE_URL);
}

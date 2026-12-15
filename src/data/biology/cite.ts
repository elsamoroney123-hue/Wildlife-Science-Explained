import type { Ref } from "./refs";

/** Turns [[key]] / [[key1|key2]] markers into numbered citation links, numbering in order of first use. */
export function makeCiter(refs: Record<string, Ref>, page: string) {
  const order: string[] = [];
  const num = (k: string) => {
    if (!refs[k]) throw new Error("Biology page " + page + " cites a missing reference: " + k);
    let i = order.indexOf(k);
    if (i < 0) {
      order.push(k);
      i = order.length - 1;
    }
    return i + 1;
  };
  const html = (text: string) =>
    text.replace(/\[\[([^\]]+)\]\]/g, (_m, keys: string) => {
      const links = keys.split("|").map((k) => {
        const n = num(k.trim());
        return '<a href="#ref-' + n + '" aria-label="Reference ' + n + '">' + n + "</a>";
      });
      return '<sup class="bio-cite">' + links.join(",") + "</sup>";
    });
  /** for plain-text places such as diagram notes */
  const plain = (text: string) =>
    text.replace(/\s*\[\[([^\]]+)\]\]/g, (_m, keys: string) => " [" + keys.split("|").map((k) => num(k.trim())).join(", ") + "]");
  const list = () => order.map((k, i) => ({ n: i + 1, key: k, ref: refs[k] }));
  return { html, plain, list };
}

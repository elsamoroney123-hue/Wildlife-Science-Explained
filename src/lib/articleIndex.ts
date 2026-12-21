/** Build a compact index of blog notes so field tools can link matching species write-ups. */
import { getCollection } from "astro:content";
import { withBase } from "./url";

const GENERIC = new Set(["bird", "birds", "animal", "animals", "wildlife", "species", "tree", "trees", "fungi", "fungus"]);

export type ArticleHit = { title: string; url: string; binomials: string[]; commons: string[] };

export async function buildArticleIndex(): Promise<ArticleHit[]> {
  const posts = await getCollection("posts");
  return posts.map((post) => {
    const text = [post.data.title, post.data.summary, post.body ?? ""].join("\n");
    const binomials = new Set<string>();
    for (const m of text.matchAll(/\*([A-Z][a-z]{2,})\s([a-z]{3,}(?:-[a-z]+)?)\*/g)) binomials.add(m[1] + " " + m[2]);
    const commons = new Set<string>();
    const subject = post.data.title.split(/[:?!]/)[0].replace(/^(the|a|an)\s+/i, "").trim();
    if (subject.length >= 4 && !GENERIC.has(subject.toLowerCase())) commons.add(subject);
    return {
      title: post.data.title,
      url: withBase("/blog/" + post.id + "/"),
      binomials: [...binomials],
      commons: [...commons],
    };
  }).sort((a, b) => a.title.localeCompare(b.title));
}

export function matchArticles(index: ArticleHit[], scientific: string, common?: string) {
  const bin = scientific.toLowerCase().split(/\s+/).slice(0, 2).join(" ");
  const exact = index.filter((a) => a.binomials.some((b) => b.toLowerCase() === bin));
  if (exact.length) return exact.slice(0, 3);
  const needle = (common || "").toLowerCase();
  if (needle.length < 4) return [];
  return index.filter((a) => a.commons.some((c) => c.toLowerCase().includes(needle) || needle.includes(c.toLowerCase()))).slice(0, 3);
}

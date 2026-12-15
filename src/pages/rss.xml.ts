import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { loadNotes } from "../lib/notes";
import { site } from "../data/site";

export async function GET(context: APIContext) {
  const notes = await loadNotes();
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return rss({
    title: site.name,
    description: site.description,
    site: new URL(base + "/", context.site ?? "https://oxon-wildlife-blog.netlify.app"),
    items: notes.map((note) => ({
      title: note.data.title,
      description: note.data.summary,
      pubDate: new Date(note.data.date + "T09:00:00Z"),
      link: `${base}/blog/${note.id}/`,
      categories: [note.data.category, ...note.data.tags.filter((t) => t !== note.data.category)],
    })),
    customData: "<language>en-gb</language>",
  });
}

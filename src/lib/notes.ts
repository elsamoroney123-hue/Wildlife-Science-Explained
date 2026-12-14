import { getCollection } from "astro:content";
import { isCategoryId, type CategoryId } from "../data/categories";

export async function loadNotes() {
  const notes = await getCollection("posts");
  return notes
    .map((note) => {
      const categories = [
        ...new Set([note.data.category, ...note.data.tags.filter(isCategoryId)]),
      ] as CategoryId[];
      return { ...note, categories };
    })
    .sort((a, b) => {
      if (a.data.date !== b.data.date) return a.data.date < b.data.date ? 1 : -1;
      return a.data.title.localeCompare(b.data.title, "en-GB");
    });
}

import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { categories } from "./data/categories";

const categoryIds = categories.map((category) => category.id) as [
  (typeof categories)[number]["id"],
  ...(typeof categories)[number]["id"][],
];

/** YAML dates arrive as Date objects. Keep a YYYY-MM-DD string so the day does not shift. */
function asIsoDate(value: unknown): unknown {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    const year = value.getUTCFullYear();
    const month = String(value.getUTCMonth() + 1).padStart(2, "0");
    const day = String(value.getUTCDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
  return value;
}

const posts = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string().min(1),
    date: z.preprocess(asIsoDate, z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD")),
    category: z.enum(categoryIds),
    /** Where the note is about: shown as a tag and used for the scope filter. */
    scope: z.enum(["oxfordshire", "global"]).default("oxfordshire"),
    tags: z.array(z.string()).default([]),
    summary: z.string().min(1),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    /** Optional interactive diagram shown inside the post. */
    widget: z.enum(["mantis-food-web"]).optional(),
  }),
});

const library = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/library" }),
  schema: z.object({
    title: z.string().min(1),
    category: z.enum(categoryIds),
    kind: z.enum(["essay", "placeholder"]),
  }),
});

export const collections = { posts, library };

import { isCategoryId, type CategoryId } from "../data/categories";

export interface PostDraft {
  title: string;
  date: string;
  category: string;
  tags: string[];
  summary: string;
  cover: string;
  coverAlt: string;
  body: string;
}

export interface DraftIssue {
  field: string;
  message: string;
}

const DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

export function isIsoDate(value: string): boolean {
  const match = DATE.exec(value);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

export function slugify(title: string): string {
  const slug = title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return slug || "untitled";
}

export function yamlQuote(value: string): string {
  const singleLine = value.replace(/\r\n/g, "\n").replace(/\s*\n\s*/g, " ").trim();
  return `"${singleLine.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}

export function validateDraft(draft: PostDraft): DraftIssue[] {
  const issues: DraftIssue[] = [];
  if (!draft.title.trim()) {
    issues.push({ field: "title", message: "Add a title before downloading." });
  }
  if (!isIsoDate(draft.date)) {
    issues.push({ field: "date", message: "Use a real date in the form YYYY-MM-DD." });
  }
  if (!isCategoryId(draft.category)) {
    issues.push({ field: "category", message: "Choose a category." });
  }
  if (!draft.summary.trim()) {
    issues.push({ field: "summary", message: "Add a short summary. It is the text on the home page." });
  }
  if (draft.cover.trim() && !draft.coverAlt.trim()) {
    issues.push({
      field: "coverAlt",
      message: "Describe the cover image in the alt text, or clear the image path.",
    });
  }
  const badTag = draft.tags.find((tag) => !tag.trim() || /[\n:]/.test(tag));
  if (badTag !== undefined) {
    issues.push({ field: "tags", message: "Tags need to be short single-line labels." });
  }
  return issues;
}

export function buildPostMarkdown(draft: PostDraft): string {
  const category = draft.category as CategoryId;
  const tags = [...new Set(draft.tags.map((tag) => tag.trim()).filter(Boolean))];
  const lines = [
    "---",
    `title: ${yamlQuote(draft.title)}`,
    `date: ${draft.date}`,
    `category: ${category}`,
    ...(tags.length ? ["tags:", ...tags.map((tag) => `  - ${yamlQuote(tag)}`)] : ["tags: []"]),
    `summary: ${yamlQuote(draft.summary)}`,
  ];
  if (draft.cover.trim()) {
    lines.push(`cover: ${yamlQuote(draft.cover.trim())}`);
    lines.push(`coverAlt: ${yamlQuote(draft.coverAlt.trim())}`);
  }
  lines.push("---", "");
  const body = draft.body.replace(/\r\n/g, "\n").replace(/^\uFEFF/, "").replace(/\s+$/, "");
  if (body) lines.push(body, "");
  else lines.push("");
  return lines.join("\n");
}

export function postFilename(title: string): string {
  return `${slugify(title)}.md`;
}

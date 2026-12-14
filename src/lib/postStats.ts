/** Simple facts computed from a post's Markdown body for the post sidebar. */

const WORDS_PER_MINUTE = 200;

/** Turn Markdown/HTML into plain prose so only readable words are counted. */
export function plainText(markdown: string): string {
  return markdown
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`|~-]+/g, " ");
}

export function wordCount(markdown: string): number {
  const words = plainText(markdown).match(/[A-Za-z0-9\u00C0-\u024F'’]+/g);
  return words ? words.length : 0;
}

export function readingMinutes(markdown: string): number {
  return Math.max(1, Math.round(wordCount(markdown) / WORDS_PER_MINUTE));
}

/** Count list items in the post's "## Sources" section (0 when there is none). */
export function sourceCount(markdown: string): number {
  const lines = markdown.split("\n");
  let inSources = false;
  let count = 0;
  for (const line of lines) {
    if (/^##\s+/.test(line)) {
      inSources = /^##\s+Sources\s*$/i.test(line.trim());
      continue;
    }
    if (inSources && /^\s*(?:[-*]|\d+\.)\s+\S/.test(line)) count += 1;
  }
  return count;
}

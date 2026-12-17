// @ts-nocheck
/**
 * Checks every post's Field photo deck: ${DECK_TARGET} photos and an IUCN Red List species link on each species card.
 * Run: npm run check:decks   (exits 1 if a post is missing photos or an IUCN link, unless it is listed in DECK_EXCEPTIONS)
 */
import fs from "node:fs";
import path from "node:path";
import { deckFor, DECK_TARGET } from "../src/data/speciesDeck";

/** Posts allowed to have fewer photos because Commons genuinely has too few free ones. Give the reason. */
const DECK_EXCEPTIONS: Record<string, string> = JSON.parse(fs.readFileSync(new URL("./deck-exceptions.json", import.meta.url), "utf8"));

const posts = fs.readdirSync(path.resolve("src/content/posts")).filter((f) => /\.mdx?$/.test(f)).map((f) => f.replace(/\.mdx?$/, ""));
let bad = 0;
for (const slug of posts) {
  const deck = deckFor(slug);
  const birdPost = /^category:\s*birds\s*$/m.test(fs.readFileSync(path.resolve("src/content/posts/" + slug + ".md"), "utf8"));
  const problems: string[] = [];
  if (deck.length < DECK_TARGET && !DECK_EXCEPTIONS[slug]) problems.push(`${deck.length}/${DECK_TARGET} deck photos`);
  const srcs = new Set();
  for (const p of deck) {
    if (srcs.has(p.src)) problems.push(`duplicate photo ${p.src}`);
    srcs.add(p.src);
    if (!fs.existsSync(path.resolve("public" + p.src))) problems.push(`missing file ${p.src}`);
    if (birdPost && p.id.sci && /^[A-Z][a-z]+ [a-z-]+$/.test(p.id.sci) && !p.id.bird) problems.push(`no Merlin/eBird code for ${p.id.sci} (add it to src/data/ebirdCodes.json)`);
    if (p.id.sci && /^[A-Z][a-z]+ [a-z-]+$/.test(p.id.sci) && !p.id.iucn) problems.push(`no IUCN link for ${p.id.sci} (add it to src/data/iucnLinks.json)`);
  }
  if (problems.length) {
    bad++;
    console.log(`✗ ${slug}: ${[...new Set(problems)].join("; ")}`);
  }
}
console.log(bad ? `${bad} post(s) need attention` : `All ${posts.length} posts OK: ${DECK_TARGET} deck photos + IUCN links`);
process.exit(bad ? 1 : 0);

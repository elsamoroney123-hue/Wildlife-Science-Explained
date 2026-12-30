/** Rank Nature's Hub search hits so an everyday animal name beats a Latin lookalike. */

const EVERYDAY: Record<string, string[]> = {
  robin: ["european robin"],
  fox: ["red fox"],
  badger: ["european badger"],
  hedgehog: ["common hedgehog", "west european hedgehog", "european hedgehog"],
  otter: ["eurasian otter"],
  seal: ["harbour seal", "harbor seal"],
  swift: ["common swift"],
  owl: ["tawny owl"],
  tit: ["eurasian blue tit", "blue tit"],
  kingfisher: ["common kingfisher"],
  deer: ["roe deer", "western roe deer"],
  bat: ["common pipistrelle"],
};

/** Extra autocomplete phrases, because iNaturalist often omits the everyday animal from a short query. */
export const EVERYDAY_LOOKUP: Record<string, string> = {
  robin: "european robin",
  fox: "red fox",
  badger: "european badger",
  hedgehog: "common hedgehog",
  otter: "eurasian otter",
  seal: "harbour seal",
  swift: "common swift",
  owl: "tawny owl",
  tit: "blue tit",
  kingfisher: "common kingfisher",
  deer: "roe deer",
  bat: "common pipistrelle",
};

const wordsOf = (value: string) => value.toLocaleLowerCase().split(/[^a-z0-9]+/).filter(Boolean);

/** Lower is better. Everyday UK names, then common-name matches, then scientific names. */
export function speciesSearchRank(common: string, scientific: string, query: string): number {
  const q = query.trim().toLocaleLowerCase();
  if (!q) return 0;
  const name = (common || "").trim().toLocaleLowerCase();
  const sci = (scientific || "").trim().toLocaleLowerCase();
  const preferred = EVERYDAY[q];
  if (preferred?.includes(name)) return 0;
  if (name === q) return 1;
  const words = wordsOf(name);
  if (words.length && words[words.length - 1] === q) return 2;
  if (words.includes(q)) return 3;
  if (name.startsWith(q)) return 4;
  if (name.includes(q)) return 5;
  if (sci.startsWith(q)) return 6;
  if (sci.includes(q)) return 7;
  return 8;
}

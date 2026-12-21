/** Match live species search hits against names only, never authorship citations. */

export type SearchVernacular = { vernacularName?: string; language?: string };

export type SearchableSpecies = {
  canonicalName?: string;
  scientificName?: string;
  authorship?: string;
  vernacularNames?: SearchVernacular[];
  matchedTerm?: string;
  commonName?: string;
};

const collapse = (value: string) => value.toLocaleLowerCase().replace(/\s+/g, " ").trim();

/** Scientific name with the taxonomic author citation removed. */
export const canonicalScientificName = (s: SearchableSpecies): string => {
  const canon = (s.canonicalName || "").trim();
  if (canon) return canon;
  let sci = (s.scientificName || "").trim();
  const auth = (s.authorship || "").trim();
  if (auth && sci) {
    const lower = sci.toLocaleLowerCase();
    const authLower = auth.toLocaleLowerCase();
    if (lower.endsWith(authLower)) sci = sci.slice(0, sci.length - auth.length).trim();
    else {
      const idx = lower.lastIndexOf(authLower);
      if (idx > 0) sci = sci.slice(0, idx).trim();
    }
  }
  return sci;
};

const scientificNameWithoutAuthorship = (s: SearchableSpecies): string => {
  let sci = (s.scientificName || "").trim();
  if (!sci) return "";
  const auth = (s.authorship || "").trim();
  if (auth) {
    const lower = sci.toLocaleLowerCase();
    const authLower = auth.toLocaleLowerCase();
    if (lower.endsWith(authLower)) sci = sci.slice(0, sci.length - auth.length).trim();
    else {
      const idx = lower.lastIndexOf(authLower);
      if (idx > 0) sci = sci.slice(0, idx).trim();
    }
  }
  const canon = (s.canonicalName || "").trim();
  if (canon && sci.toLocaleLowerCase().startsWith(canon.toLocaleLowerCase())) return canon;
  return sci;
};

const nameHaystacks = (s: SearchableSpecies): string[] => {
  const names = [
    canonicalScientificName(s),
    scientificNameWithoutAuthorship(s),
    s.commonName || "",
    s.matchedTerm || "",
  ];
  for (const v of s.vernacularNames || []) {
    if (v?.vernacularName) names.push(v.vernacularName);
  }
  return names.map(collapse).filter(Boolean);
};

/** True when the query matches a scientific or common/vernacular name, not an author citation. */
export const matchesSpeciesQuery = (s: SearchableSpecies, query: string): boolean => {
  const needle = collapse(query);
  if (!needle) return true;
  const names = nameHaystacks(s);
  if (names.some((name) => name.includes(needle))) return true;
  const tokens = needle.split(" ").filter(Boolean);
  if (tokens.length < 2) return false;
  const blob = names.join(" ");
  return tokens.every((token) => blob.includes(token));
};

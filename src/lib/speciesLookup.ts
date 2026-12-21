/** Client-side species search that matches names only, never author citations. */
import { canonicalScientificName, matchesSpeciesQuery, type SearchableSpecies } from "./speciesNameMatch";

export type LookupHit = SearchableSpecies & {
  inatId?: number;
  gbifKey?: number;
  photo?: string;
  photoCredit?: string;
  rank?: string;
};

const INAT = "https://api.inaturalist.org/v1";
const GBIF = "https://api.gbif.org/v1";

const json = async (url: string, signal?: AbortSignal) => {
  const res = await fetch(url, { signal, headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error("Request failed");
  return res.json();
};

type InatTaxon = {
  id?: number;
  name?: string;
  preferred_common_name?: string;
  matched_term?: string;
  rank?: string;
  default_photo?: { medium_url?: string; square_url?: string; attribution?: string };
};

const fromInat = (row: InatTaxon): LookupHit | null => {
  if (!row?.name) return null;
  return {
    inatId: row.id,
    canonicalName: row.name,
    scientificName: row.name,
    commonName: row.preferred_common_name,
    matchedTerm: row.matched_term,
    vernacularNames: row.preferred_common_name ? [{ vernacularName: row.preferred_common_name, language: "eng" }] : [],
    photo: row.default_photo?.medium_url || row.default_photo?.square_url,
    photoCredit: row.default_photo?.attribution,
    rank: row.rank,
  };
};

export async function searchSpeciesNames(query: string, signal?: AbortSignal): Promise<LookupHit[]> {
  const q = query.trim();
  if (q.length < 2) return [];
  const u = new URL(INAT + "/taxa/autocomplete");
  u.searchParams.set("q", q);
  u.searchParams.set("rank", "species");
  u.searchParams.set("per_page", "12");
  u.searchParams.set("is_active", "true");
  try {
    const data = await json(u.href, signal) as { results?: InatTaxon[] };
    const hits = (data.results || []).map(fromInat).filter((h): h is LookupHit => !!h && matchesSpeciesQuery(h, q));
    if (hits.length) return hits.slice(0, 8);
  } catch (err) {
    if ((err as Error).name === "AbortError") throw err;
  }
  const g = new URL(GBIF + "/species/search");
  g.searchParams.set("q", q);
  g.searchParams.set("rank", "SPECIES");
  g.searchParams.set("status", "ACCEPTED");
  g.searchParams.set("limit", "12");
  const data = await json(g.href, signal) as { results?: Array<SearchableSpecies & { key?: number; nubKey?: number }> };
  return (data.results || [])
    .filter((s) => matchesSpeciesQuery(s, q))
    .slice(0, 8)
    .map((s) => ({ ...s, gbifKey: s.key || s.nubKey, canonicalName: canonicalScientificName(s) }));
}

export async function resolveGbifKey(name: string): Promise<number | null> {
  if (!name) return null;
  const data = await json(GBIF + "/species/match?name=" + encodeURIComponent(name) + "&strict=true") as { usageKey?: number; speciesKey?: number };
  return data.usageKey || data.speciesKey || null;
}

export async function gbifSpecies(key: number) {
  return json(GBIF + "/species/" + encodeURIComponent(String(key))) as Promise<{
    key: number;
    canonicalName?: string;
    scientificName?: string;
    kingdom?: string;
    phylum?: string;
    class?: string;
    order?: string;
    family?: string;
    genus?: string;
    species?: string;
    kingdomKey?: number;
    phylumKey?: number;
    classKey?: number;
    orderKey?: number;
    familyKey?: number;
    genusKey?: number;
    speciesKey?: number;
    vernacularName?: string;
  }>;
}

export const displayName = (hit: LookupHit) => hit.commonName || canonicalScientificName(hit);

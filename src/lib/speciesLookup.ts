/** Client-side species search that matches names only, never author citations. */
import { canonicalScientificName, matchesSpeciesQuery, type SearchableSpecies } from "./speciesNameMatch";
import { fetchJson, isAbortError } from "./apiCache";

export type LookupHit = SearchableSpecies & {
  inatId?: number;
  gbifKey?: number;
  photo?: string;
  photoCredit?: string;
  rank?: string;
  wikipediaUrl?: string;
  taxonomy?: string;
};

const INAT = "https://api.inaturalist.org/v1";
const INAT_V2 = "https://api.inaturalist.org/v2";
const GBIF = "https://api.gbif.org/v1";

const json = async (url: string, signal?: AbortSignal) => fetchJson(url, { signal });

type InatTaxon = {
  id?: number;
  name?: string;
  preferred_common_name?: string;
  matched_term?: string;
  rank?: string;
  wikipedia_url?: string;
  default_photo?: { medium_url?: string; square_url?: string; attribution?: string };
  ancestors?: { name?: string; rank?: string }[];
};

const TAXONOMY_RANKS = new Set(["kingdom", "phylum", "class", "order", "family"]);

export const taxonomyFromAncestors = (ancestors?: { name?: string; rank?: string }[]) =>
  (ancestors || [])
    .filter((row) => row.name && TAXONOMY_RANKS.has((row.rank || "").toLowerCase()))
    .map((row) => row.name)
    .join(" › ");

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
    wikipediaUrl: row.wikipedia_url,
    taxonomy: taxonomyFromAncestors(row.ancestors),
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
    if (isAbortError(err)) throw err;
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

export async function fetchTaxonLite(id: number, signal?: AbortSignal): Promise<LookupHit | null> {
  const u = new URL(INAT_V2 + "/taxa/" + encodeURIComponent(String(id)));
  u.searchParams.set("fields", "id,name,preferred_common_name,wikipedia_url,default_photo.medium_url,default_photo.square_url,default_photo.attribution,ancestors.name,ancestors.rank");
  const data = await json(u.href, signal) as { results?: InatTaxon[] };
  return fromInat(data.results?.[0] || {});
}

export async function fetchTaxonByName(name: string, signal?: AbortSignal): Promise<LookupHit | null> {
  const u = new URL(INAT_V2 + "/taxa");
  u.searchParams.set("q", name);
  u.searchParams.set("rank", "species");
  u.searchParams.set("per_page", "1");
  u.searchParams.set("fields", "id,name,preferred_common_name,wikipedia_url,default_photo.medium_url,default_photo.square_url,default_photo.attribution,ancestors.name,ancestors.rank");
  const data = await json(u.href, signal) as { results?: InatTaxon[] };
  const row = (data.results || []).find((r) => (r.name || "").toLowerCase() === name.toLowerCase()) || data.results?.[0];
  const hit = row ? fromInat(row) : null;
  if (hit?.inatId && !hit.taxonomy) {
    try { return await fetchTaxonLite(hit.inatId, signal) || hit; }
    catch { return hit; }
  }
  return hit;
}

export async function resolveGbifKey(name: string, signal?: AbortSignal): Promise<number | null> {
  if (!name) return null;
  const data = await json(GBIF + "/species/match?name=" + encodeURIComponent(name) + "&strict=true", signal) as { usageKey?: number; speciesKey?: number };
  return data.usageKey || data.speciesKey || null;
}

export async function gbifSpecies(key: number, signal?: AbortSignal) {
  return json(GBIF + "/species/" + encodeURIComponent(String(key)), signal) as Promise<{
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

export async function gbifIucn(key: number, signal?: AbortSignal) {
  return fetchJson<{ code?: string } | null>(GBIF + "/species/" + encodeURIComponent(String(key)) + "/iucnRedListCategory", { signal }).catch(() => null);
}

export async function gbifCountries(key: number, signal?: AbortSignal) {
  const data = await json(GBIF + "/occurrence/search?taxonKey=" + encodeURIComponent(String(key)) + "&facet=country&facetLimit=5&limit=0", signal) as {
    facets?: { field?: string; counts?: { name: string; count: number }[] }[];
  };
  return (data.facets || []).find((f) => (f.field || "").toUpperCase() === "COUNTRY")?.counts || [];
}

export async function fetchWikiSummary(titleOrUrl: string, signal?: AbortSignal) {
  const title = titleOrUrl.includes("/wiki/")
    ? decodeURIComponent(titleOrUrl.split("/wiki/").pop() || "")
    : titleOrUrl.replace(/ /g, "_");
  if (!title) return null;
  try {
    return await fetchJson<{
      title?: string;
      extract?: string;
      thumbnail?: { source?: string };
      content_urls?: { desktop?: { page?: string } };
    }>("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(title), { signal });
  } catch (err) {
    if (isAbortError(err)) throw err;
    return null;
  }
}

export const displayName = (hit: LookupHit) => hit.commonName || canonicalScientificName(hit);

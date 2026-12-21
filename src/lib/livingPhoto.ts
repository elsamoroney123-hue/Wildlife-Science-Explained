/** Living field photographs only: iNaturalist first, then GBIF human observations. */

export type FieldPhoto = { url: string; credit: string };

export type InatPhoto = {
  medium_url?: string;
  small_url?: string;
  square_url?: string;
  attribution?: string;
};

export type GbifMedia = {
  type?: string;
  identifier?: string;
  creator?: string;
  rightsHolder?: string;
  publisher?: string;
  license?: string;
  references?: string;
  title?: string;
};

export type GbifOccurrence = {
  basisOfRecord?: string;
  media?: GbifMedia[];
};

const HERBARIUM_RE = /herbarium|nybg|kew|gbif-herbarium|specimens?|jacq|sweetgum|virtualherbarium/i;

export const isHerbariumMedia = (...parts: Array<string | undefined | null>): boolean =>
  parts.some((part) => !!part && HERBARIUM_RE.test(part));

export const httpsPhotoUrl = (value?: string | null): string | null => {
  if (!value) return null;
  try {
    const url = new URL(value.startsWith("//") ? "https:" + value : value);
    if (url.protocol === "http:") url.protocol = "https:";
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
};

export const upgradeInatPhotoUrl = (value?: string | null): string | null => {
  const src = httpsPhotoUrl(value);
  if (!src) return null;
  return src.replace(/\/(square|small)\./i, "/medium.");
};

export const inatFieldPhoto = (photo?: InatPhoto | null): FieldPhoto | null => {
  const url = upgradeInatPhotoUrl(photo?.medium_url || photo?.small_url || photo?.square_url);
  if (!url || isHerbariumMedia(url, photo?.attribution)) return null;
  return { url, credit: (photo?.attribution || "iNaturalist") + ", via iNaturalist" };
};

const licenceLabel = (license?: string) =>
  (license || "").replace(
    /^https?:\/\/creativecommons\.org\/(licenses|publicdomain)\/([^/]+)\/([^/]*).*$/,
    (_all, kind, a, b) => (kind === "publicdomain" ? String(a).toUpperCase() + (b ? " " + b : "") : "CC " + String(a).toUpperCase() + (b ? " " + b : "")),
  );

export const gbifFieldPhoto = (media: GbifMedia, occurrence?: GbifOccurrence): FieldPhoto | null => {
  if (occurrence?.basisOfRecord && occurrence.basisOfRecord !== "HUMAN_OBSERVATION") return null;
  if (media.type && media.type !== "StillImage") return null;
  const url = httpsPhotoUrl(media.identifier);
  if (!url) return null;
  if (isHerbariumMedia(url, media.publisher, media.rightsHolder, media.references, media.creator, media.title)) return null;
  const who = media.creator || media.rightsHolder || "";
  const lic = licenceLabel(media.license);
  const credit = [who, lic && lic !== media.license ? lic : (media.license || ""), media.publisher ? "via " + media.publisher : "via GBIF"].filter(Boolean).join(", ");
  return { url, credit };
};

export const pickGbifFieldPhoto = (results?: GbifOccurrence[] | null): FieldPhoto | null => {
  for (const occurrence of results || []) {
    if (occurrence.basisOfRecord && occurrence.basisOfRecord !== "HUMAN_OBSERVATION") continue;
    for (const media of occurrence.media || []) {
      const photo = gbifFieldPhoto(media, occurrence);
      if (photo) return photo;
    }
  }
  return null;
};

export const gbifHumanObservationPhotoSearch = (taxonKey: number | string, limit = 8): string => {
  const url = new URL("https://api.gbif.org/v1/occurrence/search");
  url.searchParams.set("taxonKey", String(taxonKey));
  url.searchParams.set("mediaType", "StillImage");
  url.searchParams.set("basisOfRecord", "HUMAN_OBSERVATION");
  url.searchParams.set("limit", String(limit));
  return url.href;
};

export const inatTaxonPhotoSearch = (scientificName: string): string => {
  const url = new URL("https://api.inaturalist.org/v1/taxa");
  url.searchParams.set("q", scientificName);
  url.searchParams.set("rank", "species");
  url.searchParams.set("per_page", "5");
  url.searchParams.set("is_active", "true");
  return url.href;
};

export const GBIF_TO_INAT_FUNGI: Record<number, string> = {
  5: "47170",
  34: "47169",
  95: "48250",
  12238325: "1094433",
  94: "125609",
};

/** Pick iNaturalist recordings that iOS WebKit can actually play in <audio>. */

import { fetchJson } from "./apiCache";

export type InatSound = {
  file_url?: string | null;
  file_content_type?: string | null;
};

export type InatSoundObservation = {
  id?: number;
  uri?: string | null;
  sounds?: InatSound[] | null;
};

export type PlayableMime = "audio/mpeg" | "audio/mp4" | "audio/wav";

export type PlayableSound = {
  url: string;
  mime: PlayableMime;
  rank: 1 | 2 | 3;
  observationUri?: string;
};

const BLOCKED_EXT = new Set([
  "3gp", "3gpp", "3g2", "ogg", "oga", "opus", "webm", "weba", "amr", "flac",
  "wma", "aiff", "aif", "caf", "mkv", "avi",
]);

const BLOCKED_MIME = [
  "3gpp", "3gp", "ogg", "opus", "webm", "amr", "flac", "x-flac", "wma",
];

const MPEG_EXT = new Set(["mp3"]);
const MP4_EXT = new Set(["m4a", "mp4", "aac", "m4b", "m4p"]);
const WAV_EXT = new Set(["wav", "wave"]);

export const SOUND_FETCH_SIZE = 10;
export const SOUND_CANDIDATE_LIMIT = 5;
export const SOUND_FIELDS = "id,uri,sounds.file_url,sounds.file_content_type";
export const SOUND_LIBRARY_FIELDS = "id,uri,place_guess,taxon.name,taxon.preferred_common_name,taxon.default_photo.medium_url,user.login,user.name,sounds.file_url,sounds.file_content_type";

export function toHttpsUrl(raw: string): string {
  const url = raw.trim();
  if (url.startsWith("http://")) return "https://" + url.slice("http://".length);
  if (url.startsWith("//")) return "https:" + url;
  return url;
}

export function soundExtension(url: string): string {
  const clean = url.split("#")[0].split("?")[0];
  const base = clean.split("/").pop() || "";
  const dot = base.lastIndexOf(".");
  return dot >= 0 ? base.slice(dot + 1).toLowerCase() : "";
}

const mimeOf = (sound: InatSound) => (sound.file_content_type || "").trim().toLowerCase();

const mimeBlocked = (mime: string) => BLOCKED_MIME.some((part) => mime.includes(part)) || mime.startsWith("video/");

export function classifySound(sound: InatSound): PlayableSound | null {
  const raw = (sound.file_url || "").trim();
  if (!raw) return null;
  const url = toHttpsUrl(raw);
  if (!/^https:\/\//i.test(url)) return null;
  const ext = soundExtension(url);
  const mime = mimeOf(sound);
  if (BLOCKED_EXT.has(ext) || mimeBlocked(mime)) return null;

  const octet = !mime || mime === "application/octet-stream" || mime === "binary/octet-stream";
  const mpegMime = mime === "audio/mpeg" || mime === "audio/mp3" || mime === "audio/x-mpeg";
  const mp4Mime = mime === "audio/mp4" || mime === "audio/x-m4a" || mime === "audio/aac" || mime === "audio/m4a" || mime === "audio/x-aac";
  const wavMime = mime === "audio/wav" || mime === "audio/x-wav" || mime === "audio/wave" || mime === "audio/vnd.wave";

  if ((MPEG_EXT.has(ext) && (mpegMime || octet || !mime)) || (!ext && mpegMime) || (octet && mpegMime)) {
    return { url, mime: "audio/mpeg", rank: 1 };
  }
  if ((MP4_EXT.has(ext) && (mp4Mime || octet || !mime)) || (!ext && mp4Mime) || (octet && mp4Mime)) {
    return { url, mime: "audio/mp4", rank: 2 };
  }
  if ((WAV_EXT.has(ext) && (wavMime || octet || !mime)) || (!ext && wavMime) || (octet && wavMime)) {
    return { url, mime: "audio/wav", rank: 3 };
  }
  return null;
}

export function collectPlayableSounds(
  observations: InatSoundObservation[] | null | undefined,
  limit = SOUND_CANDIDATE_LIMIT,
): PlayableSound[] {
  const seen = new Set<string>();
  const found: PlayableSound[] = [];
  for (const obs of observations || []) {
    for (const sound of obs.sounds || []) {
      const playable = classifySound(sound);
      if (!playable || seen.has(playable.url)) continue;
      seen.add(playable.url);
      found.push({ ...playable, observationUri: obs.uri || undefined });
    }
  }
  found.sort((a, b) => a.rank - b.rank);
  return found.slice(0, Math.max(1, limit));
}

export function firstObservationUri(observations: InatSoundObservation[] | null | undefined): string | undefined {
  for (const obs of observations || []) {
    if (obs.uri) return obs.uri;
    if (obs.id) return "https://www.inaturalist.org/observations/" + obs.id;
  }
  return undefined;
}

export function observationsSoundsUrl(taxonId: number | string, perPage = SOUND_FETCH_SIZE): string {
  const u = new URL("https://api.inaturalist.org/v2/observations");
  u.searchParams.set("taxon_id", String(taxonId));
  u.searchParams.set("sounds", "true");
  u.searchParams.set("quality_grade", "research");
  u.searchParams.set("per_page", String(perPage));
  u.searchParams.set("order", "desc");
  u.searchParams.set("order_by", "created_at");
  u.searchParams.set("only_id", "false");
  u.searchParams.set("fields", SOUND_FIELDS);
  return u.href;
}

export function observationsLibraryUrl(taxonId: number | string, perPage = 24): string {
  const u = new URL("https://api.inaturalist.org/v2/observations");
  u.searchParams.set("taxon_id", String(taxonId));
  u.searchParams.set("sounds", "true");
  u.searchParams.set("quality_grade", "research");
  u.searchParams.set("per_page", String(perPage));
  u.searchParams.set("order", "desc");
  u.searchParams.set("order_by", "created_at");
  u.searchParams.set("only_id", "false");
  u.searchParams.set("fields", SOUND_LIBRARY_FIELDS);
  return u.href;
}

export async function fetchPlayableSounds(
  taxonId: number | string,
  signal?: AbortSignal,
): Promise<{ candidates: PlayableSound[]; observationUri?: string }> {
  const data = await fetchJson<{ results?: InatSoundObservation[] }>(observationsSoundsUrl(taxonId), { signal });
  const results = data.results || [];
  return { candidates: collectPlayableSounds(results), observationUri: firstObservationUri(results) };
}

import type { PlayableSound } from "./inatSound";

const FALLBACK = "No playable recording available on this device";

export type SoundPlayerOptions = {
  candidates: PlayableSound[];
  observationUri?: string;
  preload?: "none" | "metadata";
  empty?: boolean;
};

const listenLink = (uri?: string) => {
  if (!uri) return null;
  const a = document.createElement("a");
  a.href = uri;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.textContent = "Listen on iNaturalist";
  return a;
};

export function renderSoundFallback(host: HTMLElement, observationUri?: string): void {
  host.replaceChildren();
  const note = document.createElement("p");
  note.className = "sound-fallback";
  note.textContent = FALLBACK;
  const link = listenLink(observationUri);
  if (link) {
    note.append(" · ");
    note.appendChild(link);
  }
  host.appendChild(note);
}

export function mountSoundPlayer(host: HTMLElement, options: SoundPlayerOptions): HTMLAudioElement | null {
  const candidates = options.candidates.filter((c) => c.url && c.mime);
  const observationUri = options.observationUri || candidates[0]?.observationUri;
  host.replaceChildren();
  host.classList.add("sound-player");
  if (!candidates.length) {
    if (options.empty !== false) renderSoundFallback(host, observationUri);
    return null;
  }

  const audio = document.createElement("audio");
  audio.controls = true;
  audio.preload = options.preload || "metadata";
  audio.setAttribute("playsinline", "");
  // Do not set crossOrigin: static.inaturalist.org serves range requests without CORS headers,
  // and anonymous CORS breaks playback on iOS WebKit.

  let index = 0;
  let settled = false;

  const failAll = () => {
    if (settled) return;
    settled = true;
    audio.pause();
    audio.removeAttribute("src");
    audio.replaceChildren();
    renderSoundFallback(host, observationUri);
  };

  const loadCandidate = (next: number) => {
    const candidate = candidates[next];
    if (!candidate) {
      failAll();
      return;
    }
    index = next;
    audio.replaceChildren();
    const source = document.createElement("source");
    source.src = candidate.url;
    source.type = candidate.mime;
    audio.appendChild(source);
    audio.src = candidate.url;
    audio.load();
  };

  audio.addEventListener("error", () => {
    if (settled) return;
    if (index + 1 < candidates.length) loadCandidate(index + 1);
    else failAll();
  });

  host.appendChild(audio);
  loadCandidate(0);
  return audio;
}

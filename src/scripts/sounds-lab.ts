import { collectPlayableSounds, firstObservationUri, observationsLibraryUrl, type InatSoundObservation } from "../lib/inatSound";
import { mountSoundPlayer } from "../lib/inatSoundPlayer";
import { searchSpeciesNames } from "../lib/speciesLookup";
import { fetchJson, isAbortError } from "../lib/apiCache";

type SoundObs = InatSoundObservation & {
  taxon?: { name?: string; preferred_common_name?: string; default_photo?: { medium_url?: string } };
  place_guess?: string;
  user?: { login?: string; name?: string };
};

const root = document.querySelector<HTMLElement>("[data-sounds]");
if (root) {
  const grid = root.querySelector<HTMLElement>("[data-sounds-grid]")!;
  const status = root.querySelector<HTMLElement>("[data-sounds-status]")!;
  const retry = root.querySelector<HTMLButtonElement>("[data-sounds-retry]")!;
  const input = root.querySelector<HTMLInputElement>("[data-sounds-q]")!;
  const hub = root.dataset.hub || "/natures-hub/";
  const tabs: Record<string, string> = { amphibians: "20978", insects: "47158", mammals: "40151", birds: "3" };
  let group = "birds";
  let taxonId = "";
  let loadGen = 0;
  let ctrl: AbortController | null = null;

  const skeleton = () => {
    grid.replaceChildren();
    for (let i = 0; i < 6; i++) {
      const art = document.createElement("article");
      art.className = "sound-card sound-card--skel";
      const img = document.createElement("div");
      img.className = "ft-skel sound-skel-photo";
      const body = document.createElement("div");
      body.className = "sound-body";
      for (let j = 0; j < 4; j++) {
        const line = document.createElement("div");
        line.className = "ft-skel";
        body.appendChild(line);
      }
      art.append(img, body);
      grid.appendChild(art);
    }
  };

  const card = (obs: SoundObs) => {
    const art = document.createElement("article");
    art.className = "sound-card";
    const img = document.createElement("img");
    img.alt = obs.taxon?.preferred_common_name || obs.taxon?.name || "Species photograph";
    img.src = obs.taxon?.default_photo?.medium_url || "";
    img.loading = "lazy";
    img.decoding = "async";
    const body = document.createElement("div");
    body.className = "sound-body";
    const h = document.createElement("h2");
    h.textContent = obs.taxon?.preferred_common_name || obs.taxon?.name || "Unknown species";
    const sci = document.createElement("p");
    sci.textContent = obs.taxon?.name || "";
    sci.style.fontStyle = "italic";
    const place = document.createElement("p");
    place.textContent = obs.place_guess || "Location not given";
    const who = document.createElement("p");
    who.textContent = "Recorded by " + (obs.user?.name || obs.user?.login || "an iNaturalist observer");
    const player = document.createElement("div");
    mountSoundPlayer(player, {
      candidates: collectPlayableSounds([obs], 5),
      observationUri: obs.uri || firstObservationUri([obs]),
      preload: "none",
    });
    const link = document.createElement("p");
    const a = document.createElement("a");
    a.href = hub + "?q=" + encodeURIComponent(obs.taxon?.name || "");
    a.textContent = "View in Nature's Hub";
    link.appendChild(a);
    body.append(h, sci, place, who, player, link);
    art.append(img, body);
    return art;
  };

  const paintRows = (results: SoundObs[]) => {
    const withSound = results.filter((r) => (r.sounds || []).some((s) => s.file_url));
    const playable = withSound
      .map((row) => ({ row, best: collectPlayableSounds([row], 5)[0]?.rank ?? 9 }))
      .filter((item) => item.best < 9)
      .sort((a, b) => a.best - b.best)
      .map((item) => item.row);
    const rows = (playable.length ? playable : withSound).slice(0, 12);
    grid.replaceChildren();
    if (!rows.length) {
      status.textContent = "No research-grade recordings turned up for this filter. Try another group or species.";
      return;
    }
    rows.forEach((row) => grid.appendChild(card(row)));
    status.textContent = rows.length + " recordings from iNaturalist research-grade observations.";
  };

  const load = async () => {
    const gen = ++loadGen;
    ctrl?.abort();
    ctrl = new AbortController();
    status.classList.remove("is-error");
    status.textContent = "Loading research-grade recordings…";
    retry.hidden = true;
    skeleton();
    const url = observationsLibraryUrl(taxonId || tabs[group], 24);
    try {
      const data = await fetchJson<{ results?: SoundObs[] }>(url, { signal: ctrl.signal });
      if (gen !== loadGen) return;
      paintRows(data.results || []);
    } catch (err) {
      if (gen !== loadGen || isAbortError(err)) return;
      status.classList.add("is-error");
      status.textContent = "The sound library could not be loaded. Check the connection and try again.";
      retry.hidden = false;
      grid.replaceChildren();
    }
  };

  root.querySelectorAll<HTMLButtonElement>("[data-sound-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      group = btn.dataset.soundTab || "birds";
      taxonId = "";
      input.value = "";
      root.querySelectorAll("[data-sound-tab]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      void load();
    });
  });
  retry.addEventListener("click", () => { void load(); });
  input.addEventListener("change", async () => {
    const q = input.value.trim();
    if (!q) { taxonId = ""; void load(); return; }
    status.textContent = "Searching species names…";
    try {
      const hits = await searchSpeciesNames(q);
      if (!hits[0]?.inatId) {
        status.textContent = "No species name matched that search.";
        return;
      }
      taxonId = String(hits[0].inatId);
      input.value = hits[0].commonName || hits[0].canonicalName || q;
      void load();
    } catch {
      status.classList.add("is-error");
      status.textContent = "Species search failed. Try again.";
      retry.hidden = false;
    }
  });
  void load();
}

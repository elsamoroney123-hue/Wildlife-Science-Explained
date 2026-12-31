import { fetchSeasonality, renderSeasonality } from "../lib/seasonality";
import { fetchPlayableSounds } from "../lib/inatSound";
import { mountSoundPlayer } from "../lib/inatSoundPlayer";
import { taxonMayHaveSound } from "../lib/speciesSound";
import { fetchChildren, fetchLineage, renderTreePath } from "../lib/treeOfLife";
import { fetchJson } from "../lib/apiCache";

type Detail = {
  scientific: string;
  common?: string;
  kingdom?: string;
  groups?: string[];
  gbifKey: Promise<number | null>;
  wrap: HTMLElement;
  notes: { title: string; url: string }[];
  stillOpen: () => boolean;
};

const hub = document.querySelector<HTMLElement>("[data-ws]")?.dataset.hub || "/natures-hub/";

const inatTaxon = async (scientific: string): Promise<{ id: number; iconic?: string } | null> => {
  if (!scientific) return null;
  const u = new URL("https://api.inaturalist.org/v1/taxa");
  u.searchParams.set("q", scientific);
  u.searchParams.set("rank", "species");
  u.searchParams.set("per_page", "1");
  try {
    const data = await fetchJson<{ results?: { id?: number; name?: string; iconic_taxon_name?: string }[] }>(u.href);
    const row = data?.results?.[0];
    if (!row?.id) return null;
    return { id: row.id, iconic: row.iconic_taxon_name };
  } catch {
    return null;
  }
};

document.addEventListener("wng:species-detail", ((event: CustomEvent<Detail>) => {
  const d = event.detail;
  if (!d?.wrap) return;
  const sound = document.createElement("div");
  sound.className = "sound-player nh-sound";
  sound.hidden = true;
  const season = document.createElement("div");
  const tree = document.createElement("div");
  d.wrap.append(sound, season, tree);
  renderSeasonality(season, null);
  const knownSilent = !taxonMayHaveSound(d.kingdom, d.groups);
  if (!knownSilent) {
    void inatTaxon(d.scientific).then(async (taxon) => {
      if (!d.stillOpen()) return;
      if (!taxon || !taxonMayHaveSound(d.kingdom, d.groups, taxon.iconic)) return;
      try {
        const found = await fetchPlayableSounds(taxon.id);
        if (!d.stillOpen()) return;
        if (!found.candidates.length) return;
        sound.hidden = false;
        mountSoundPlayer(sound, {
          candidates: found.candidates,
          observationUri: found.observationUri,
          preload: "none",
        });
      } catch {
        if (d.stillOpen()) sound.hidden = true;
      }
    }).catch(() => {
      if (d.stillOpen()) sound.hidden = true;
    });
  }
  void d.gbifKey.then(async (key) => {
    if (!d.stillOpen()) return;
    if (!key) {
      renderSeasonality(season, null, { error: "No GBIF key was found, so the seasonality chart cannot be drawn." });
      return;
    }
    try { renderSeasonality(season, await fetchSeasonality(key)); }
    catch { renderSeasonality(season, null, { error: "Seasonality could not be loaded just now." }); }
    if (!d.stillOpen()) return;
    try {
      const { steps } = await fetchLineage(key);
      const genus = steps.find((s) => s.rank === "genus");
      const cousins = genus?.key ? await fetchChildren(genus.key) : [];
      if (!d.stillOpen()) return;
      renderTreePath(tree, steps, {
        currentKey: key,
        cousins,
        cousinLabel: genus ? "Other species in " + genus.name : "Nearby relatives",
        notes: d.notes,
        hubHref: (name) => hub + "?q=" + encodeURIComponent(name),
      });
    } catch {
      tree.textContent = "The Tree of Life path could not be loaded just now.";
    }
  });
}) as EventListener);

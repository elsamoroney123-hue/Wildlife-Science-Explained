import { fetchSeasonality, renderSeasonality } from "../lib/seasonality";
import { fetchChildren, fetchLineage, renderTreePath } from "../lib/treeOfLife";

type Detail = {
  scientific: string;
  common?: string;
  gbifKey: Promise<number | null>;
  wrap: HTMLElement;
  notes: { title: string; url: string }[];
  stillOpen: () => boolean;
};

const hub = document.querySelector<HTMLElement>("[data-ws]")?.dataset.hub || "/natures-hub/";

document.addEventListener("wng:species-detail", ((event: CustomEvent<Detail>) => {
  const d = event.detail;
  if (!d?.wrap) return;
  const season = document.createElement("div");
  const tree = document.createElement("div");
  d.wrap.append(season, tree);
  renderSeasonality(season, null);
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

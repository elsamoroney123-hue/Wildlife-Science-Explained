import { fetchChildren, fetchLineage, renderTreePath, type LineageStep } from "../lib/treeOfLife";
import { resolveGbifKey, searchSpeciesNames } from "../lib/speciesLookup";
import { bindSpeciesPicker } from "./species-picker";

type Article = { title: string; url: string; binomials: string[]; commons: string[] };

const root = document.querySelector<HTMLElement>("[data-tree]");
if (root) {
  const input = root.querySelector<HTMLInputElement>("[data-tree-q]")!;
  const suggest = root.querySelector<HTMLElement>("[data-tree-suggest]")!;
  const host = root.querySelector<HTMLElement>("[data-tree-host]")!;
  const status = root.querySelector<HTMLElement>("[data-tree-status]")!;
  const hub = root.dataset.hub || "/natures-hub/";
  let articles: Article[] = [];
  try { articles = JSON.parse(root.dataset.articles || "[]") as Article[]; } catch { articles = []; }

  const notesFor = (sci: string, common?: string) => {
    const bin = sci.toLowerCase().split(/\s+/).slice(0, 2).join(" ");
    const exact = articles.filter((a) => a.binomials.some((b) => b.toLowerCase() === bin));
    if (exact.length) return exact.slice(0, 3);
    const needle = (common || "").toLowerCase();
    if (needle.length < 4) return [];
    return articles.filter((a) => a.commons.some((c) => needle.includes(c.toLowerCase()) || c.toLowerCase().includes(needle))).slice(0, 3);
  };

  const showKey = async (key: number, sci: string, common?: string) => {
    status.textContent = "Loading the GBIF lineage…";
    host.replaceChildren();
    try {
      const { steps } = await fetchLineage(key);
      const genus = steps.find((s) => s.rank === "genus");
      const family = steps.find((s) => s.rank === "family");
      const cousins = genus?.key ? await fetchChildren(genus.key) : family?.key ? await fetchChildren(family.key) : [];
      renderTreePath(host, steps, {
        currentKey: key,
        cousins,
        cousinLabel: genus ? "Other species in " + genus.name : "Nearby relatives",
        notes: notesFor(sci, common),
        hubHref: (name) => hub + "?q=" + encodeURIComponent(name),
        onSelect: (step: LineageStep) => {
          if (step.rank === "species") return;
          input.value = step.name;
        },
      });
      status.textContent = "Lineage from GBIF Backbone Taxonomy.";
    } catch {
      status.textContent = "The Tree of Life path could not be loaded just now.";
    }
  };

  bindSpeciesPicker(input, suggest, async (hit) => {
    const sci = hit.canonicalName || hit.scientificName || "";
    const key = hit.gbifKey || await resolveGbifKey(sci);
    if (!key) { status.textContent = "GBIF could not match that species."; return; }
    await showKey(key, sci, hit.commonName);
  });

  root.querySelector<HTMLButtonElement>("[data-tree-go]")?.addEventListener("click", async () => {
    const q = input.value.trim();
    if (!q) return;
    const hits = await searchSpeciesNames(q);
    if (!hits[0]) { status.textContent = "No species name matched."; return; }
    const sci = hits[0].canonicalName || hits[0].scientificName || q;
    const key = hits[0].gbifKey || await resolveGbifKey(sci);
    if (key) await showKey(key, sci, hits[0].commonName);
  });

  input.value = "Vulpes vulpes";
  void resolveGbifKey("Vulpes vulpes").then((key) => { if (key) void showKey(key, "Vulpes vulpes", "Red fox"); });
}

import { fetchSeasonality, renderSeasonality } from "../lib/seasonality";
import { gbifSpecies, resolveGbifKey, type LookupHit } from "../lib/speciesLookup";
import { bindSpeciesPicker } from "./species-picker";

const IUCN: Record<string, string> = {
  EX: "Extinct", EW: "Extinct in the Wild", CR: "Critically Endangered", EN: "Endangered",
  VU: "Vulnerable", NT: "Near Threatened", LC: "Least Concern", DD: "Data Deficient",
};

const root = document.querySelector<HTMLElement>("[data-compare]");
if (root) {
  const cards = [0, 1].map((i) => root.querySelector<HTMLElement>("[data-compare-card='" + i + "']")!);
  const status = root.querySelector<HTMLElement>("[data-compare-status]")!;

  const paint = async (slot: number, hit: LookupHit) => {
    const card = cards[slot];
    card.replaceChildren();
    const img = document.createElement("img");
    img.alt = hit.commonName || hit.canonicalName || "Species photograph";
    const body = document.createElement("div");
    body.className = "cmp-body";
    const h = document.createElement("h2");
    h.textContent = hit.commonName || hit.canonicalName || "Species";
    const sci = document.createElement("p");
    sci.className = "cmp-sci";
    sci.textContent = hit.canonicalName || hit.scientificName || "";
    body.append(h, sci);
    card.append(img, body);
    if (hit.photo) img.src = hit.photo;
    status.textContent = "Loading live facts…";

    const name = hit.canonicalName || hit.scientificName || "";
    const gbifKey = hit.gbifKey || await resolveGbifKey(name);
    if (hit.inatId) {
      try {
        const tax = await fetch("https://api.inaturalist.org/v1/taxa/" + hit.inatId).then((r) => r.json()) as {
          results?: { default_photo?: { medium_url?: string; attribution?: string }; wikipedia_url?: string }[];
        };
        const photo = tax.results?.[0]?.default_photo?.medium_url;
        if (photo) img.src = photo;
      } catch { /* keep search photo */ }
      try {
        const obs = await fetch("https://api.inaturalist.org/v1/observations?taxon_id=" + hit.inatId + "&sounds=true&quality_grade=research&per_page=1").then((r) => r.json()) as {
          results?: { sounds?: { file_url?: string }[]; uri?: string }[];
        };
        const sound = obs.results?.[0]?.sounds?.[0]?.file_url;
        if (sound) {
          const audio = document.createElement("audio");
          audio.controls = true;
          audio.src = sound;
          audio.preload = "none";
          body.appendChild(audio);
        }
      } catch { /* no sound */ }
    }
    if (!img.src) {
      try {
        const wiki = await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(name.replace(/ /g, "_"))).then((r) => r.ok ? r.json() : null) as { thumbnail?: { source?: string } } | null;
        if (wiki?.thumbnail?.source) img.src = wiki.thumbnail.source;
      } catch { /* placeholder stays */ }
    }

    if (gbifKey) {
      const sp = await gbifSpecies(gbifKey);
      const tax = document.createElement("p");
      tax.textContent = [sp.kingdom, sp.phylum, sp.class, sp.order, sp.family].filter(Boolean).join(" › ");
      body.appendChild(tax);
      try {
        const iucn = await fetch("https://api.gbif.org/v1/species/" + gbifKey + "/iucnRedListCategory").then((r) => r.ok ? r.json() : null) as { code?: string } | null;
        const code = (iucn?.code || "").toUpperCase();
        if (IUCN[code]) {
          const badge = document.createElement("span");
          badge.className = "iucn-badge";
          badge.textContent = "IUCN: " + IUCN[code] + " (" + code + ")";
          body.appendChild(badge);
        }
      } catch { /* no IUCN */ }
      try {
        const occ = await fetch("https://api.gbif.org/v1/occurrence/search?taxonKey=" + gbifKey + "&facet=country&facetLimit=5&limit=0").then((r) => r.json()) as {
          facets?: { field?: string; counts?: { name: string; count: number }[] }[];
        };
        const countries = (occ.facets || []).find((f) => (f.field || "").toUpperCase() === "COUNTRY")?.counts || [];
        if (countries.length) {
          const p = document.createElement("p");
          p.textContent = "Top countries: " + countries.map((c) => c.name).join(", ");
          body.appendChild(p);
        }
      } catch { /* no countries */ }
      const season = document.createElement("div");
      body.appendChild(season);
      try { renderSeasonality(season, await fetchSeasonality(gbifKey), { compact: true }); }
      catch { renderSeasonality(season, null, { error: "Seasonality could not be loaded just now." }); }
    }
    const hub = document.createElement("p");
    const a = document.createElement("a");
    a.href = (root.dataset.hub || "/natures-hub/") + "?q=" + encodeURIComponent(name);
    a.textContent = "Open in Nature's Hub";
    hub.appendChild(a);
    body.appendChild(hub);
    status.textContent = "Comparison updated.";
  };

  [0, 1].forEach((i) => {
    const input = root.querySelector<HTMLInputElement>("[data-compare-q='" + i + "']")!;
    const list = root.querySelector<HTMLElement>("[data-compare-suggest='" + i + "']")!;
    bindSpeciesPicker(input, list, (hit) => { void paint(i, hit); });
  });

  root.querySelectorAll<HTMLButtonElement>("[data-pair]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const [a, b] = (btn.dataset.pair || "").split("|");
      const load = async (slot: number, sci: string) => {
        const input = root.querySelector<HTMLInputElement>("[data-compare-q='" + slot + "']")!;
        input.value = sci;
        const hits = await fetch("https://api.inaturalist.org/v1/taxa?q=" + encodeURIComponent(sci) + "&rank=species&per_page=1").then((r) => r.json()) as {
          results?: { id: number; name: string; preferred_common_name?: string; default_photo?: { medium_url?: string } }[];
        };
        const row = hits.results?.[0];
        await paint(slot, {
          inatId: row?.id,
          canonicalName: row?.name || sci,
          scientificName: row?.name || sci,
          commonName: row?.preferred_common_name,
          photo: row?.default_photo?.medium_url,
        });
      };
      status.textContent = "Loading starter pair…";
      await Promise.all([load(0, a), load(1, b)]);
    });
  });

  root.querySelector<HTMLButtonElement>("[data-pair]")?.click();
}

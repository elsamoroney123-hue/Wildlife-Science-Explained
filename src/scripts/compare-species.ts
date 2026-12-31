import { fetchSeasonality, renderSeasonality } from "../lib/seasonality";
import { fetchPlayableSounds } from "../lib/inatSound";
import { mountSoundPlayer } from "../lib/inatSoundPlayer";
import { taxonMayHaveSound } from "../lib/speciesSound";
import {
  fetchTaxonByName,
  fetchTaxonLite,
  fetchWikiSummary,
  gbifCountries,
  gbifIucn,
  gbifSpecies,
  resolveGbifKey,
  type LookupHit,
} from "../lib/speciesLookup";
import { isAbortError } from "../lib/apiCache";
import { starterByName, type CompareStarter } from "../data/compareStarters";
import { bindSpeciesPicker } from "./species-picker";

const IUCN: Record<string, string> = {
  EX: "Extinct", EW: "Extinct in the Wild", CR: "Critically Endangered", EN: "Endangered",
  VU: "Vulnerable", NT: "Near Threatened", LC: "Least Concern", DD: "Data Deficient",
};

const root = document.querySelector<HTMLElement>("[data-compare]");
if (root) {
  const cards = [0, 1].map((i) => root.querySelector<HTMLElement>("[data-compare-card='" + i + "']")!);
  const status = root.querySelector<HTMLElement>("[data-compare-status]")!;
  const photoBase = root.dataset.photoBase || "";
  const gens = [0, 0];
  const ctrls: (AbortController | null)[] = [null, null];

  const localPhoto = (src?: string) => {
    if (!src) return "";
    if (/^https?:\/\//i.test(src)) return src;
    return photoBase.replace(/\/$/, "") + src;
  };

  const skel = (label: string) => {
    const wrap = document.createElement("div");
    wrap.className = "cmp-skel";
    wrap.setAttribute("aria-hidden", "true");
    const bar = document.createElement("span");
    bar.className = "ft-skel";
    bar.title = label;
    wrap.appendChild(bar);
    return wrap;
  };

  const still = (slot: number, gen: number) => gens[slot] === gen;

  const paintShell = (slot: number, hit: LookupHit, starter?: CompareStarter) => {
    const card = cards[slot];
    card.replaceChildren();
    const img = document.createElement("img");
    img.alt = hit.commonName || hit.canonicalName || "Species photograph";
    img.decoding = "async";
    const photo = localPhoto(starter?.photo) || hit.photo || "";
    if (photo) img.src = photo;
    else img.className = "cmp-ph";
    const body = document.createElement("div");
    body.className = "cmp-body";
    const h = document.createElement("h2");
    h.dataset.cmpName = "";
    h.textContent = hit.commonName || hit.canonicalName || "Species";
    const sci = document.createElement("p");
    sci.className = "cmp-sci";
    sci.dataset.cmpSci = "";
    sci.textContent = hit.canonicalName || hit.scientificName || "";
    const tax = document.createElement("p");
    tax.className = "cmp-tax";
    tax.dataset.cmpTax = "";
    tax.textContent = starter?.taxonomy || hit.taxonomy || "";
    if (!tax.textContent) tax.appendChild(skel("taxonomy"));
    const wiki = document.createElement("div");
    wiki.dataset.cmpWiki = "";
    wiki.appendChild(skel("wikipedia"));
    const iucn = document.createElement("div");
    iucn.dataset.cmpIucn = "";
    iucn.appendChild(skel("iucn"));
    const countries = document.createElement("div");
    countries.dataset.cmpCountries = "";
    countries.appendChild(skel("countries"));
    const season = document.createElement("div");
    season.dataset.cmpSeason = "";
    renderSeasonality(season, null, { compact: true });
    const player = document.createElement("div");
    player.dataset.cmpSound = "";
    player.appendChild(skel("sound"));
    const hub = document.createElement("p");
    const a = document.createElement("a");
    const name = hit.canonicalName || hit.scientificName || "";
    a.href = (root.dataset.hub || "/natures-hub/") + "?q=" + encodeURIComponent(name);
    a.textContent = "Open in Nature's Hub";
    hub.appendChild(a);
    body.append(h, sci, tax, wiki, iucn, countries, season, player, hub);
    card.append(img, body);
    return { img, body, tax, wiki, iucn, countries, season, player };
  };

  const paint = async (slot: number, hit: LookupHit) => {
    const gen = ++gens[slot];
    ctrls[slot]?.abort();
    const ctrl = new AbortController();
    ctrls[slot] = ctrl;
    const starter = starterByName(hit.canonicalName || hit.scientificName || "");
    const merged: LookupHit = starter ? { ...starter, ...hit, photo: hit.photo || localPhoto(starter.photo), taxonomy: hit.taxonomy || starter.taxonomy, gbifKey: hit.gbifKey || starter.gbifKey, inatId: hit.inatId || starter.inatId } : hit;
    const parts = paintShell(slot, merged, starter);
    status.textContent = "Showing species cards. Live facts are filling in…";

    const name = merged.canonicalName || merged.scientificName || "";

    const taxonTask = (async () => {
      try {
        const tax = merged.inatId
          ? await fetchTaxonLite(merged.inatId, ctrl.signal)
          : await fetchTaxonByName(name, ctrl.signal);
        if (!still(slot, gen) || !tax) return tax;
        if (tax.commonName) {
          const h = cards[slot].querySelector("[data-cmp-name]");
          if (h) h.textContent = tax.commonName;
        }
        if (tax.canonicalName) {
          const sci = cards[slot].querySelector("[data-cmp-sci]");
          if (sci) sci.textContent = tax.canonicalName;
        }
        if (tax.photo) parts.img.src = tax.photo;
        if (tax.taxonomy) {
          parts.tax.replaceChildren();
          parts.tax.textContent = tax.taxonomy;
        }
        if (tax.inatId) merged.inatId = tax.inatId;
        if (tax.wikipediaUrl) merged.wikipediaUrl = tax.wikipediaUrl;
        if (tax.canonicalName) merged.canonicalName = tax.canonicalName;
        return tax;
      } catch (err) {
        if (!isAbortError(err) && still(slot, gen) && !parts.tax.textContent) {
          parts.tax.replaceChildren();
        }
        return null;
      }
    })();

    void taxonTask.then(async (tax) => {
      if (!still(slot, gen)) return;
      try {
        const wiki = await fetchWikiSummary(tax?.wikipediaUrl || merged.wikipediaUrl || name, ctrl.signal);
        if (!still(slot, gen)) return;
        parts.wiki.replaceChildren();
        if (wiki?.extract) {
          const p = document.createElement("p");
          p.className = "cmp-wiki";
          const text = wiki.extract.trim();
          p.textContent = text.length > 280 ? text.slice(0, 277).replace(/\s+\S*$/, "") + "…" : text;
          parts.wiki.appendChild(p);
        }
        if (!parts.img.src && wiki?.thumbnail?.source) parts.img.src = wiki.thumbnail.source;
      } catch (err) {
        if (!isAbortError(err) && still(slot, gen)) parts.wiki.replaceChildren();
      }
    });

    void taxonTask.then(async (tax) => {
      if (!still(slot, gen)) return;
      const inatId = tax?.inatId || merged.inatId;
      parts.player.replaceChildren();
      if (!taxonMayHaveSound(tax?.taxonomy || merged.taxonomy)) {
        parts.player.hidden = true;
        return;
      }
      if (!inatId) {
        parts.player.hidden = true;
        return;
      }
      try {
        const sounds = await fetchPlayableSounds(inatId, ctrl.signal);
        if (!still(slot, gen)) return;
        if (!sounds.candidates.length) {
          parts.player.hidden = true;
          return;
        }
        parts.player.hidden = false;
        mountSoundPlayer(parts.player, {
          candidates: sounds.candidates,
          observationUri: sounds.observationUri,
          preload: "none",
        });
      } catch (err) {
        if (!still(slot, gen) || isAbortError(err)) return;
        parts.player.hidden = true;
      }
    });

    const gbifTask = (async () => {
      if (merged.gbifKey) return merged.gbifKey;
      try { return await resolveGbifKey(name, ctrl.signal); }
      catch { return null; }
    })();

    void gbifTask.then(async (gbifKey) => {
      if (!still(slot, gen)) return;
      if (!gbifKey) {
        parts.tax.replaceChildren();
        parts.iucn.replaceChildren();
        parts.countries.replaceChildren();
        renderSeasonality(parts.season, null, { compact: true, error: "No GBIF match was found for this species." });
        return;
      }
      try {
        const sp = await gbifSpecies(gbifKey, ctrl.signal);
        if (!still(slot, gen)) return;
        if (!parts.tax.textContent) {
          parts.tax.textContent = [sp.kingdom, sp.phylum, sp.class, sp.order, sp.family].filter(Boolean).join(" › ");
        }
      } catch { /* taxonomy can stay from iNaturalist */ }

      void gbifIucn(gbifKey, ctrl.signal).then((iucn) => {
        if (!still(slot, gen)) return;
        parts.iucn.replaceChildren();
        const code = (iucn?.code || "").toUpperCase();
        if (!IUCN[code]) return;
        const badge = document.createElement("span");
        badge.className = "iucn-badge";
        badge.textContent = "IUCN: " + IUCN[code] + " (" + code + ")";
        parts.iucn.appendChild(badge);
      }).catch(() => { if (still(slot, gen)) parts.iucn.replaceChildren(); });

      void gbifCountries(gbifKey, ctrl.signal).then((rows) => {
        if (!still(slot, gen)) return;
        parts.countries.replaceChildren();
        if (!rows.length) return;
        const p = document.createElement("p");
        p.textContent = "Top countries: " + rows.map((c) => c.name).join(", ");
        parts.countries.appendChild(p);
      }).catch(() => { if (still(slot, gen)) parts.countries.replaceChildren(); });

      try {
        const season = await fetchSeasonality(gbifKey, ctrl.signal);
        if (!still(slot, gen)) return;
        renderSeasonality(parts.season, season, { compact: true });
      } catch (err) {
        if (!still(slot, gen) || isAbortError(err)) return;
        renderSeasonality(parts.season, null, { compact: true, error: "Seasonality could not be loaded just now." });
      }
    });

    void Promise.allSettled([taxonTask, gbifTask]).then(() => {
      if (still(slot, gen) && gens[0] && gens[1]) status.textContent = "Comparison updated. Extra facts appear as each source answers.";
    });
  };

  [0, 1].forEach((i) => {
    const input = root.querySelector<HTMLInputElement>("[data-compare-q='" + i + "']")!;
    const list = root.querySelector<HTMLElement>("[data-compare-suggest='" + i + "']")!;
    bindSpeciesPicker(input, list, (hit) => { void paint(i, hit); });
  });

  const loadStarter = (slot: number, sci: string) => {
    const input = root.querySelector<HTMLInputElement>("[data-compare-q='" + slot + "']")!;
    input.value = sci;
    const starter = starterByName(sci);
    if (starter) {
      void paint(slot, { ...starter, photo: localPhoto(starter.photo) });
      return;
    }
    void fetchTaxonByName(sci).then((hit) => {
      if (hit) void paint(slot, hit);
    }).catch(() => {
      status.textContent = "That starter species could not be loaded just now.";
    });
  };

  root.querySelectorAll<HTMLButtonElement>("[data-pair]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const [a, b] = (btn.dataset.pair || "").split("|");
      status.textContent = "Loading starter pair…";
      loadStarter(0, a);
      loadStarter(1, b);
    });
  });

  loadStarter(0, "Vulpes vulpes");
  loadStarter(1, "Vulpes lagopus");
}

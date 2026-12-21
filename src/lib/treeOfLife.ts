/** Clickable GBIF lineage from kingdom to species, plus genus and family cousins. */

export type LineageStep = { rank: string; name: string; key?: number };
export type Cousin = { key: number; name: string; common?: string };

const GBIF = "https://api.gbif.org/v1";
const RANKS = ["kingdom", "phylum", "class", "order", "family", "genus", "species"] as const;

const json = async (url: string, signal?: AbortSignal) => {
  const res = await fetch(url, { signal, headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error("GBIF request failed");
  return res.json();
};

export async function fetchLineage(taxonKey: number, signal?: AbortSignal) {
  const sp = await json(GBIF + "/species/" + encodeURIComponent(String(taxonKey)), signal) as Record<string, string | number | undefined>;
  const steps: LineageStep[] = [];
  for (const rank of RANKS) {
    const name = String(sp[rank] || "");
    if (!name) continue;
    const keyName = rank + "Key";
    const key = typeof sp[keyName] === "number" ? sp[keyName] as number : undefined;
    steps.push({ rank, name, key });
  }
  return { species: sp, steps };
}

export async function fetchChildren(parentKey: number, signal?: AbortSignal): Promise<Cousin[]> {
  const data = await json(GBIF + "/species/" + encodeURIComponent(String(parentKey)) + "/children?limit=16", signal) as {
    results?: { key?: number; nubKey?: number; canonicalName?: string; scientificName?: string; vernacularName?: string; rank?: string; taxonomicStatus?: string }[];
  };
  return (data.results || [])
    .filter((r) => (r.taxonomicStatus || "ACCEPTED").toUpperCase() === "ACCEPTED")
    .filter((r) => (r.rank || "").toUpperCase() === "SPECIES" || (r.rank || "").toUpperCase() === "GENUS")
    .map((r) => ({ key: r.key || r.nubKey || 0, name: r.canonicalName || r.scientificName || "", common: r.vernacularName }))
    .filter((r) => r.key && r.name)
    .slice(0, 12);
}

export function renderTreePath(
  host: HTMLElement,
  steps: LineageStep[],
  opts: {
    currentKey?: number;
    cousins?: Cousin[];
    cousinLabel?: string;
    notes?: { title: string; url: string }[];
    hubHref: (name: string) => string;
    onSelect?: (step: LineageStep) => void;
  },
) {
  host.replaceChildren();
  host.classList.add("tree-path");
  const title = document.createElement("p");
  title.className = "tree-path-title";
  title.textContent = "Tree of Life path";
  host.appendChild(title);
  const ol = document.createElement("ol");
  ol.className = "tree-path-steps";
  steps.forEach((step, i) => {
    const li = document.createElement("li");
    const btn = document.createElement(opts.onSelect ? "button" : "a") as HTMLButtonElement | HTMLAnchorElement;
    btn.className = "tree-path-step" + (i === steps.length - 1 ? " is-current" : "");
    if (btn instanceof HTMLButtonElement) {
      btn.type = "button";
      btn.addEventListener("click", () => opts.onSelect?.(step));
    } else {
      btn.href = opts.hubHref(step.name);
    }
    const rank = document.createElement("span");
    rank.className = "tree-path-rank";
    rank.textContent = step.rank;
    const name = document.createElement("span");
    name.className = "tree-path-name";
    name.textContent = step.name;
    btn.append(rank, name);
    li.appendChild(btn);
    ol.appendChild(li);
  });
  host.appendChild(ol);
  if (opts.cousins?.length) {
    const h = document.createElement("p");
    h.className = "tree-path-sub";
    h.textContent = opts.cousinLabel || "Cousins nearby";
    host.appendChild(h);
    const ul = document.createElement("ul");
    ul.className = "tree-path-cousins";
    opts.cousins.forEach((c) => {
      if (c.key === opts.currentKey) return;
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = opts.hubHref(c.name);
      a.textContent = c.common ? c.common + " (" + c.name + ")" : c.name;
      li.appendChild(a);
      ul.appendChild(li);
    });
    host.appendChild(ul);
  }
  if (opts.notes?.length) {
    const h = document.createElement("p");
    h.className = "tree-path-sub";
    h.textContent = "Matching Wild Nature Guide notes";
    host.appendChild(h);
    const ul = document.createElement("ul");
    ul.className = "tree-path-notes";
    opts.notes.forEach((n) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = n.url;
      a.textContent = n.title;
      li.appendChild(a);
      ul.appendChild(li);
    });
    host.appendChild(ul);
  }
}

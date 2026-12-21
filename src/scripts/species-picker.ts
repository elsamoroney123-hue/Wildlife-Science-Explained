import { displayName, searchSpeciesNames, type LookupHit } from "../lib/speciesLookup";

export function bindSpeciesPicker(
  input: HTMLInputElement,
  list: HTMLElement,
  onPick: (hit: LookupHit) => void,
) {
  let ctrl: AbortController | null = null;
  let timer = 0;
  const hide = () => { list.hidden = true; list.replaceChildren(); };
  const show = (hits: LookupHit[]) => {
    list.replaceChildren();
    hits.forEach((hit) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = displayName(hit) + " · " + (hit.canonicalName || hit.scientificName || "");
      btn.addEventListener("click", () => {
        input.value = displayName(hit);
        hide();
        onPick(hit);
      });
      list.appendChild(btn);
    });
    list.hidden = hits.length === 0;
  };
  input.addEventListener("input", () => {
    window.clearTimeout(timer);
    const q = input.value.trim();
    if (q.length < 2) { hide(); return; }
    timer = window.setTimeout(async () => {
      ctrl?.abort();
      ctrl = new AbortController();
      try { show(await searchSpeciesNames(q, ctrl.signal)); }
      catch (err) { if ((err as Error).name !== "AbortError") hide(); }
    }, 180);
  });
  document.addEventListener("click", (e) => {
    if (e.target === input || list.contains(e.target as Node)) return;
    hide();
  });
}

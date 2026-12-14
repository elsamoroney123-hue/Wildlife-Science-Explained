export function initNoteFilter(root: HTMLElement) {
  const buttons = [...root.querySelectorAll<HTMLButtonElement>("[data-filter]")];
  const scopeButtons = [...root.querySelectorAll<HTMLButtonElement>("[data-scope-filter]")];
  const cards = [...root.querySelectorAll<HTMLElement>("[data-note]")];
  const empty = root.querySelector<HTMLElement>("[data-empty-notes]");
  const params = new URLSearchParams(location.search);
  let current = params.get("category") || "all";
  let scope = params.get("scope") || "all";

  const apply = () => {
    let shown = 0;
    for (const card of cards) {
      const cats = (card.dataset.categories || "").split(/\s+/).filter(Boolean);
      const match =
        (current === "all" || cats.includes(current)) && (scope === "all" || card.dataset.scope === scope);
      card.hidden = !match;
      if (match) shown += 1;
    }
    if (empty) empty.hidden = shown !== 0;
    // Category chip counts follow the Where filter (only when the page has one).
    if (scopeButtons.length) {
      for (const button of buttons) {
        const count = button.querySelector<HTMLElement>(".count");
        if (!count) continue;
        const cat = button.dataset.filter || "all";
        count.textContent = String(
          cards.filter((card) => {
            const cats = (card.dataset.categories || "").split(/\s+/).filter(Boolean);
            return (scope === "all" || card.dataset.scope === scope) && (cat === "all" || cats.includes(cat));
          }).length,
        );
      }
    }
    for (const button of buttons) {
      button.setAttribute("aria-pressed", button.dataset.filter === current ? "true" : "false");
    }
    for (const button of scopeButtons) {
      button.setAttribute("aria-pressed", button.dataset.scopeFilter === scope ? "true" : "false");
    }
  };

  const remember = (key: string, value: string) => {
    const url = new URL(location.href);
    if (value === "all") url.searchParams.delete(key);
    else url.searchParams.set(key, value);
    history.replaceState(null, "", url);
  };

  for (const button of buttons) {
    button.addEventListener("click", () => {
      current = button.dataset.filter || "all";
      remember("category", current);
      apply();
    });
  }
  for (const button of scopeButtons) {
    button.addEventListener("click", () => {
      scope = button.dataset.scopeFilter || "all";
      remember("scope", scope);
      apply();
    });
  }

  if (!buttons.some((button) => button.dataset.filter === current)) current = "all";
  if (scopeButtons.length && !scopeButtons.some((button) => button.dataset.scopeFilter === scope)) scope = "all";
  if (!scopeButtons.length) scope = "all";
  apply();
}

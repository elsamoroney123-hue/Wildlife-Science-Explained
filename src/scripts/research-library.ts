const categories = [
  "all",
  "birds",
  "mammals",
  "insects",
  "amphibians-reptiles",
  "fish",
  "plants-habitats",
  "ecology",
  "places",
];

export function initResearchLibrary(root: HTMLElement) {
  const buttons = [...root.querySelectorAll<HTMLButtonElement>("[data-category]")];
  const search = root.querySelector<HTMLInputElement>("#library-search");
  const rows = [...root.querySelectorAll<HTMLElement>("[data-filter-item]")];
  const counts = [...root.querySelectorAll<HTMLElement>("[data-count-for]")];
  const empties = [...root.querySelectorAll<HTMLElement>("[data-empty-for]")];
  let query = "";

  const categoryOf = () => document.documentElement.dataset.category || "all";

  const syncPressed = () => {
    const category = categoryOf();
    for (const button of buttons) {
      button.setAttribute("aria-pressed", button.dataset.category === category ? "true" : "false");
    }
  };

  const apply = () => {
    const category = categoryOf();
    const q = query.trim().toLowerCase();
    const visible = new Map<string, number>();
    for (const key of ["studies", "sites", "sources"]) visible.set(key, 0);

    for (const row of rows) {
      const cats = (row.dataset.categories || "").split(/\s+/).filter(Boolean);
      const catOk = category === "all" || cats.includes(category);
      const textOk = !q || (row.textContent || "").toLowerCase().includes(q);
      const show = catOk && textOk;
      row.hidden = !show;
      if (show) {
        const collection = row.dataset.collection || "";
        visible.set(collection, (visible.get(collection) ?? 0) + 1);
      }
    }

    for (const count of counts) {
      const collection = count.dataset.countFor || "";
      const total = rows.filter((row) => row.dataset.collection === collection).length;
      const shown = visible.get(collection) ?? 0;
      count.textContent = `Showing ${shown} of ${total}`;
    }

    for (const empty of empties) {
      const collection = empty.dataset.emptyFor || "";
      empty.hidden = (visible.get(collection) ?? 0) !== 0;
    }
  };

  const setCategory = (category: string, updateUrl: boolean) => {
    const next = categories.includes(category) ? category : "all";
    document.documentElement.dataset.category = next;
    if (updateUrl) {
      const url = new URL(location.href);
      if (next === "all") url.searchParams.delete("category");
      else url.searchParams.set("category", next);
      history.replaceState(null, "", url);
    }
    syncPressed();
    apply();
  };

  for (const button of buttons) {
    button.addEventListener("click", () => setCategory(button.dataset.category || "all", true));
  }

  search?.addEventListener("input", () => {
    query = search.value;
    apply();
  });

  for (const table of root.querySelectorAll<HTMLTableElement>("table[data-sortable]")) {
    const head = table.tHead?.rows[0];
    const body = table.tBodies[0];
    if (!head || !body) continue;
    const original = [...body.rows];
    head.querySelectorAll<HTMLButtonElement>("[data-sort]").forEach((button, index) => {
      button.addEventListener("click", () => {
        const th = button.closest("th");
        const current = th?.getAttribute("aria-sort");
        const dir = current === "ascending" ? "descending" : "ascending";
        for (const cell of head.cells) cell.setAttribute("aria-sort", "none");
        th?.setAttribute("aria-sort", dir);
        const sorted = [...body.rows].sort((a, b) => {
          const av = (a.cells[index]?.textContent || "").trim().toLowerCase();
          const bv = (b.cells[index]?.textContent || "").trim().toLowerCase();
          const cmp = av.localeCompare(bv, "en-GB", { numeric: true });
          return dir === "ascending" ? cmp : -cmp;
        });
        for (const row of sorted) body.append(row);
        button.dataset.dir = dir;
      });
    });

    const reset = table.closest("section")?.querySelector<HTMLButtonElement>("[data-sort-reset]");
    reset?.addEventListener("click", () => {
      for (const row of original) body.append(row);
      for (const cell of head.cells) cell.setAttribute("aria-sort", "none");
    });
  }

  const initial = document.documentElement.dataset.category || "all";
  setCategory(initial, false);
}

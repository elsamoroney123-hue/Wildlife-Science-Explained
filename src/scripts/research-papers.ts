type SortId = "newest" | "oldest" | "title";

const uniqueTopics = (root: HTMLElement) => {
  const topics = new Set<string>();
  for (const card of root.querySelectorAll<HTMLElement>("[data-paper]")) {
    for (const topic of (card.dataset.topics || "").split("|").filter(Boolean)) topics.add(topic);
  }
  return [...topics];
};

export function initResearchPapers(root: HTMLElement) {
  const form = root.querySelector<HTMLFormElement>("[data-paper-filters]");
  const search = root.querySelector<HTMLInputElement>("[data-paper-search]");
  const openAccess = root.querySelector<HTMLButtonElement>("[data-open-access]");
  const topicButtons = [...root.querySelectorAll<HTMLButtonElement>("[data-topic]")];
  const readability = root.querySelector<HTMLSelectElement>("[data-readability]");
  const method = root.querySelector<HTMLSelectElement>("[data-method]");
  const sort = root.querySelector<HTMLSelectElement>("[data-sort]");
  const count = root.querySelector<HTMLElement>("[data-paper-count]");
  const empty = root.querySelector<HTMLElement>("[data-paper-empty]");
  const clear = root.querySelector<HTMLButtonElement>("[data-clear-filters]");
  const list = root.querySelector<HTMLElement>("[data-paper-list]");
  const cards = [...root.querySelectorAll<HTMLElement>("[data-paper]")];
  const total = cards.length;

  const state = {
    query: "",
    openAccessOnly: false,
    topic: "all",
    readability: "all",
    method: "all",
    sort: "newest" as SortId,
  };

  const haystack = (card: HTMLElement) =>
    [
      card.dataset.title,
      card.dataset.authors,
      card.dataset.journal,
      card.dataset.topics,
      card.dataset.finding,
      card.dataset.note,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

  const matches = (card: HTMLElement) => {
    const q = state.query.trim().toLowerCase();
    if (q && !haystack(card).includes(q)) return false;
    if (state.openAccessOnly && card.dataset.openAccess !== "true") return false;
    if (state.topic !== "all" && !(card.dataset.topics || "").split("|").includes(state.topic)) return false;
    if (state.readability !== "all" && card.dataset.readability !== state.readability) return false;
    if (state.method !== "all" && card.dataset.method !== state.method) return false;
    return true;
  };

  const isFiltered = () =>
    Boolean(state.query.trim()) ||
    state.openAccessOnly ||
    state.topic !== "all" ||
    state.readability !== "all" ||
    state.method !== "all" ||
    state.sort !== "newest";

  const sorted = (items: HTMLElement[]) => {
    const copy = items.slice();
    copy.sort((a, b) => {
      if (state.sort === "title") {
        return (a.dataset.title || "").localeCompare(b.dataset.title || "", "en-GB", { sensitivity: "base" });
      }
      const ay = Number(a.dataset.year || 0);
      const by = Number(b.dataset.year || 0);
      if (ay !== by) return state.sort === "oldest" ? ay - by : by - ay;
      return (a.dataset.title || "").localeCompare(b.dataset.title || "", "en-GB", { sensitivity: "base" });
    });
    return copy;
  };

  const apply = () => {
    const visible = cards.filter(matches);
    const ordered = sorted(cards);
    if (list) {
      for (const card of ordered) list.append(card);
    }
    for (const card of cards) card.hidden = !visible.includes(card);

    if (count) count.textContent = `Showing ${visible.length} of ${total} papers`;
    if (empty) empty.hidden = visible.length !== 0;
    if (clear) clear.hidden = !isFiltered();

    for (const button of topicButtons) {
      button.setAttribute("aria-pressed", button.dataset.topic === state.topic ? "true" : "false");
    }
    openAccess?.setAttribute("aria-pressed", state.openAccessOnly ? "true" : "false");
  };

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    apply();
  });

  search?.addEventListener("input", () => {
    state.query = search.value;
    apply();
  });

  openAccess?.addEventListener("click", () => {
    state.openAccessOnly = !state.openAccessOnly;
    apply();
  });

  for (const button of topicButtons) {
    button.addEventListener("click", () => {
      state.topic = button.dataset.topic || "all";
      apply();
    });
  }

  readability?.addEventListener("change", () => {
    state.readability = readability.value;
    apply();
  });
  method?.addEventListener("change", () => {
    state.method = method.value;
    apply();
  });
  sort?.addEventListener("change", () => {
    state.sort = (sort.value as SortId) || "newest";
    apply();
  });

  clear?.addEventListener("click", () => {
    state.query = "";
    state.openAccessOnly = false;
    state.topic = "all";
    state.readability = "all";
    state.method = "all";
    state.sort = "newest";
    if (search) search.value = "";
    if (readability) readability.value = "all";
    if (method) method.value = "all";
    if (sort) sort.value = "newest";
    apply();
    search?.focus();
  });

  uniqueTopics(root);
  apply();
}

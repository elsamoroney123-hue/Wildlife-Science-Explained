import DOMPurify from "dompurify";
import { marked } from "marked";
import { categories, isCategoryId } from "../data/categories";
import {
  buildPostMarkdown,
  postFilename,
  validateDraft,
  type PostDraft,
} from "../lib/postFile";

const STORAGE_KEY = "oxfordshire-wildlife-notes.drafts.v1";

interface StoredDraft extends PostDraft {
  id: string;
  updatedAt: string;
}

interface Store {
  activeId: string;
  drafts: StoredDraft[];
}

interface CiteRef {
  n: number;
  title: string;
  href: string;
}

interface IndexStudy {
  study: string;
  who: string;
  finding: string;
  categories: string[];
  refs: CiteRef[];
}

interface IndexSource {
  id: number;
  title: string;
  site: string;
  href: string;
  categories: string[];
}

interface IndexPlace {
  place: string;
  see: string;
  categories: string[];
  refs: CiteRef[];
}

export interface ResearchIndex {
  studies: IndexStudy[];
  sources: IndexSource[];
  places: IndexPlace[];
}

marked.setOptions({ gfm: true, breaks: false });

function today(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function uid(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `draft-${Date.now()}`;
}

function blankDraft(): StoredDraft {
  return {
    id: uid(),
    title: "",
    date: today(),
    category: "birds",
    tags: ["birds"],
    summary: "",
    cover: "",
    coverAlt: "",
    body: "",
    updatedAt: new Date().toISOString(),
  };
}

function loadStore(): { store: Store; warning: string } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { store: { activeId: "", drafts: [] }, warning: "" };
    const parsed = JSON.parse(raw) as Store;
    if (!parsed || !Array.isArray(parsed.drafts)) throw new Error("bad shape");
    const drafts = parsed.drafts.filter((draft) => draft && typeof draft.id === "string");
    return { store: { activeId: parsed.activeId || drafts[0]?.id || "", drafts }, warning: "" };
  } catch {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) localStorage.setItem(`${STORAGE_KEY}.backup`, raw);
    } catch {
      /* private mode or a full disk */
    }
    return {
      store: { activeId: "", drafts: [] },
      warning: "Saved drafts could not be read. A copy was kept in this browser if there was room.",
    };
  }
}

function saveStore(store: Store) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

function citationForRefs(label: string, refs: CiteRef[]): string {
  const linked = refs.filter((ref) => ref.href);
  if (linked.length === 1 && linked[0].n) {
    return `${label} [[${linked[0].n}]](${linked[0].href})`;
  }
  if (linked.length === 1) return `[${label}](${linked[0].href})`;
  if (!linked.length) return label;
  const notes = linked.map((ref) => `[[${ref.n}]](${ref.href})`).join(", ");
  return `${label} (${notes})`;
}

function renderPreview(markdown: string): string {
  const parsed = marked.parse(markdown);
  const html = typeof parsed === "string" ? parsed : "";
  return DOMPurify.sanitize(html, { USE_PROFILES: { html: true } });
}

function insertAtCursor(textarea: HTMLTextAreaElement, snippet: string) {
  const start = textarea.selectionStart ?? textarea.value.length;
  const end = textarea.selectionEnd ?? textarea.value.length;
  const before = textarea.value.slice(0, start);
  const after = textarea.value.slice(end);
  const padBefore = before.length > 0 && !/\s$/.test(before) ? " " : "";
  const padAfter = after.length > 0 && !/^\s/.test(after) ? " " : "";
  textarea.value = `${before}${padBefore}${snippet}${padAfter}${after}`;
  const cursor = before.length + padBefore.length + snippet.length;
  textarea.focus();
  textarea.setSelectionRange(cursor, cursor);
  textarea.dispatchEvent(new Event("input", { bubbles: true }));
}

export function initWriteDesk(root: HTMLElement, index: ResearchIndex) {
  const loaded = loadStore();
  const store = loaded.store;
  if (!store.drafts.length) {
    const draft = blankDraft();
    store.drafts.push(draft);
    store.activeId = draft.id;
  }
  if (!store.drafts.some((draft) => draft.id === store.activeId)) {
    store.activeId = store.drafts[0].id;
  }

  const title = root.querySelector<HTMLInputElement>("#draft-title")!;
  const date = root.querySelector<HTMLInputElement>("#draft-date")!;
  const category = root.querySelector<HTMLSelectElement>("#draft-category")!;
  const summary = root.querySelector<HTMLTextAreaElement>("#draft-summary")!;
  const cover = root.querySelector<HTMLInputElement>("#draft-cover")!;
  const coverAlt = root.querySelector<HTMLInputElement>("#draft-cover-alt")!;
  const body = root.querySelector<HTMLTextAreaElement>("#draft-body")!;
  const preview = root.querySelector<HTMLElement>("#draft-preview")!;
  const status = root.querySelector<HTMLElement>("#draft-status")!;
  const issues = root.querySelector<HTMLElement>("#draft-issues")!;
  const picker = root.querySelector<HTMLSelectElement>("#draft-picker")!;
  const tagBox = root.querySelector<HTMLElement>("#tag-picker")!;
  const customTag = root.querySelector<HTMLInputElement>("#custom-tag")!;
  const results = root.querySelector<HTMLElement>("#library-results")!;
  const librarySearch = root.querySelector<HTMLInputElement>("#cite-search")!;
  const panel = root.querySelector<HTMLElement>("#library-panel")!;
  const openLibrary = root.querySelector<HTMLButtonElement>("#open-library")!;
  const closeLibrary = root.querySelector<HTMLButtonElement>("#close-library")!;
  const tabs = [...root.querySelectorAll<HTMLButtonElement>("[data-pane-tab]")];
  const panes = [...root.querySelectorAll<HTMLElement>("[data-pane]")];

  let active = store.drafts.find((draft) => draft.id === store.activeId)!;
  let customTags: string[] = [];

  const known = new Set<string>(categories.map((item) => item.id));

  const persist = () => {
    active.updatedAt = new Date().toISOString();
    store.activeId = active.id;
    try {
      saveStore(store);
      const when = new Date(active.updatedAt).toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
      });
      status.textContent = `Saved in this browser at ${when}.`;
    } catch {
      status.textContent = "Could not save in this browser. Download a copy so the writing is not lost.";
    }
  };

  const readForm = () => {
    const checked = [
      ...tagBox.querySelectorAll<HTMLInputElement>("input[type='checkbox']:checked"),
    ].map((input) => input.value);
    active.title = title.value;
    active.date = date.value;
    active.category = category.value;
    active.summary = summary.value;
    active.cover = cover.value;
    active.coverAlt = coverAlt.value;
    active.body = body.value;
    active.tags = [...new Set([...checked, ...customTags])];
  };

  const paintPreview = () => {
    const html = renderPreview(body.value);
    preview.innerHTML = html;
    preview.classList.toggle("is-empty", !body.value.trim());
  };

  const paintTags = () => {
    tagBox.innerHTML = "";
    const legend = document.createElement("legend");
    legend.textContent = "Tags";
    tagBox.append(legend);
    const selected = new Set(active.tags);
    for (const item of categories) {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "checkbox";
      input.value = item.id;
      input.checked = selected.has(item.id);
      label.append(input, document.createTextNode(` ${item.label}`));
      tagBox.append(label);
    }
    customTags = active.tags.filter((tag) => !known.has(tag));
    for (const tag of customTags) {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "checkbox";
      input.value = tag;
      input.checked = true;
      input.addEventListener("change", () => {
        if (!input.checked) customTags = customTags.filter((item) => item !== tag);
        readForm();
        persist();
      });
      label.append(input, document.createTextNode(` ${tag}`));
      tagBox.append(label);
    }
  };

  const paintPicker = () => {
    picker.innerHTML = "";
    const ordered = [...store.drafts].sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1));
    for (const draft of ordered) {
      const option = document.createElement("option");
      option.value = draft.id;
      option.textContent = draft.title.trim() || "Untitled draft";
      option.selected = draft.id === active.id;
      picker.append(option);
    }
  };

  const fillForm = () => {
    title.value = active.title;
    date.value = active.date || today();
    category.value = isCategoryId(active.category) ? active.category : "birds";
    summary.value = active.summary;
    cover.value = active.cover;
    coverAlt.value = active.coverAlt;
    body.value = active.body;
    paintTags();
    paintPicker();
    paintPreview();
    renderResults(librarySearch.value);
  };

  const onEdit = () => {
    readForm();
    paintPreview();
    paintPicker();
    persist();
  };

  const renderResults = (rawQuery: string) => {
    const q = rawQuery.trim().toLowerCase();
    results.innerHTML = "";
    if (!q) {
      const hint = document.createElement("p");
      hint.className = "meta";
      hint.textContent = "Search by a species, a place, an author or a source number.";
      results.append(hint);
      return;
    }

    const studyHits = index.studies.filter((study) =>
      `${study.study} ${study.who} ${study.finding} ${study.refs.map((ref) => ref.n).join(" ")}`
        .toLowerCase()
        .includes(q),
    );
    const sourceHits = index.sources.filter((source) =>
      `${source.id} ${source.title} ${source.site}`.toLowerCase().includes(q),
    );
    const placeHits = index.places.filter((place) =>
      `${place.place} ${place.see}`.toLowerCase().includes(q),
    );

    const addGroup = (label: string, nodes: HTMLElement[]) => {
      if (!nodes.length) return;
      const heading = document.createElement("p");
      heading.className = "kicker";
      heading.textContent = label;
      results.append(heading);
      for (const node of nodes) results.append(node);
    };

    const studyNodes = studyHits.slice(0, 8).map((study) => {
      const item = document.createElement("article");
      item.className = "result";
      const h = document.createElement("h3");
      h.textContent = study.study;
      const p = document.createElement("p");
      p.textContent = study.finding;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "button";
      button.textContent = "Insert citation";
      button.addEventListener("click", () => {
        insertAtCursor(body, citationForRefs(study.study, study.refs));
      });
      item.append(h, p, button);
      return item;
    });

    const sourceNodes = sourceHits.slice(0, 8).map((source) => {
      const item = document.createElement("article");
      item.className = "result";
      const h = document.createElement("h3");
      h.textContent = `${source.id}. ${source.title}`;
      const p = document.createElement("p");
      p.textContent = source.site;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "button";
      button.textContent = "Insert link";
      button.addEventListener("click", () => {
        insertAtCursor(body, `[[${source.id}]](${source.href})`);
      });
      item.append(h, p, button);
      return item;
    });

    const placeNodes = placeHits.slice(0, 6).map((place) => {
      const item = document.createElement("article");
      item.className = "result";
      const h = document.createElement("h3");
      h.textContent = place.place;
      const p = document.createElement("p");
      p.textContent = place.see;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "button";
      button.textContent = "Insert citation";
      button.addEventListener("click", () => {
        insertAtCursor(body, citationForRefs(place.place, place.refs));
      });
      item.append(h, p, button);
      return item;
    });

    addGroup("Studies", studyNodes);
    addGroup("Sources", sourceNodes);
    addGroup("Places", placeNodes);

    if (!studyNodes.length && !sourceNodes.length && !placeNodes.length) {
      const none = document.createElement("p");
      none.textContent = "Nothing in the library matches that search.";
      results.append(none);
    }
  };

  const setPane = (name: string) => {
    for (const tab of tabs) {
      const on = tab.dataset.paneTab === name;
      tab.setAttribute("aria-pressed", on ? "true" : "false");
    }
    for (const pane of panes) pane.hidden = pane.dataset.pane !== name;
  };

  const wide = window.matchMedia("(min-width: 1280px)");

  const setLibraryOpen = (open: boolean) => {
    const show = open || wide.matches;
    panel.classList.toggle("is-open", show);
    panel.inert = !show;
    openLibrary.setAttribute("aria-expanded", show ? "true" : "false");
    if (show && !wide.matches) librarySearch.focus();
  };

  title.addEventListener("input", onEdit);
  date.addEventListener("input", onEdit);
  summary.addEventListener("input", onEdit);
  cover.addEventListener("input", onEdit);
  coverAlt.addEventListener("input", onEdit);
  body.addEventListener("input", onEdit);
  category.addEventListener("change", () => {
    readForm();
    if (isCategoryId(category.value) && !active.tags.includes(category.value)) {
      active.tags = [...active.tags, category.value];
      paintTags();
    }
    persist();
  });
  tagBox.addEventListener("change", onEdit);

  root.querySelector("#add-tag")?.addEventListener("click", () => {
    const value = customTag.value.trim();
    if (!value) return;
    readForm();
    if (!active.tags.includes(value)) active.tags.push(value);
    customTag.value = "";
    paintTags();
    persist();
  });

  root.querySelector("#new-draft")?.addEventListener("click", () => {
    readForm();
    persist();
    active = blankDraft();
    store.drafts.push(active);
    store.activeId = active.id;
    fillForm();
    persist();
    title.focus();
  });

  picker.addEventListener("change", () => {
    readForm();
    persist();
    const next = store.drafts.find((draft) => draft.id === picker.value);
    if (!next) return;
    active = next;
    store.activeId = active.id;
    fillForm();
    persist();
  });

  root.querySelector("#delete-draft")?.addEventListener("click", () => {
    const confirm = root.querySelector<HTMLElement>("#delete-confirm");
    if (confirm) confirm.hidden = false;
  });

  root.querySelector("#delete-cancel")?.addEventListener("click", () => {
    const confirm = root.querySelector<HTMLElement>("#delete-confirm");
    if (confirm) confirm.hidden = true;
  });

  root.querySelector("#delete-yes")?.addEventListener("click", () => {
    store.drafts = store.drafts.filter((draft) => draft.id !== active.id);
    if (!store.drafts.length) store.drafts.push(blankDraft());
    active = store.drafts[0];
    store.activeId = active.id;
    const confirm = root.querySelector<HTMLElement>("#delete-confirm");
    if (confirm) confirm.hidden = true;
    fillForm();
    persist();
  });

  root.querySelector("#download-post")?.addEventListener("click", () => {
    readForm();
    persist();
    const problems = validateDraft(active);
    issues.innerHTML = "";
    if (problems.length) {
      const list = document.createElement("ul");
      list.className = "issues";
      for (const problem of problems) {
        const item = document.createElement("li");
        item.textContent = problem.message;
        list.append(item);
      }
      issues.append(list);
      status.textContent = "Fix the notes above, then download again.";
      return;
    }
    const file = buildPostMarkdown(active);
    const blob = new Blob([file], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = postFilename(active.title);
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    status.textContent = `Downloaded ${postFilename(active.title)}. Move it into src/content/posts/.`;
  });

  librarySearch.addEventListener("input", () => renderResults(librarySearch.value));
  openLibrary.addEventListener("click", () => setLibraryOpen(!panel.classList.contains("is-open")));
  closeLibrary.addEventListener("click", () => {
    setLibraryOpen(false);
    openLibrary.focus();
  });

  for (const tab of tabs) {
    tab.addEventListener("click", () => setPane(tab.dataset.paneTab || "write"));
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      readForm();
      persist();
    }
  });

  if (loaded.warning) status.textContent = loaded.warning;
  fillForm();
  setPane("write");
  setLibraryOpen(wide.matches);
  wide.addEventListener("change", (event) => setLibraryOpen(event.matches));
}

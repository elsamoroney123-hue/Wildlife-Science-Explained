/** Study page tabs: Flashcards, Guess the call, field signs, 3D bone quiz, 3D skull quiz. */

const TAB_IDS = ["flashcards", "guess-the-call", "field-signs", "bone-quiz", "skull-quiz"] as const;
type TabId = (typeof TAB_IDS)[number];

function isTabId(value: string): value is TabId {
  return (TAB_IDS as readonly string[]).includes(value);
}

export function initStudyTabs() {
  const tablist = document.querySelector<HTMLElement>("[data-study-tabs]");
  if (!tablist || tablist.dataset.ready) return;
  tablist.dataset.ready = "1";

  const tabs = Array.from(tablist.querySelectorAll<HTMLButtonElement>("[role='tab']"));
  const panels = TAB_IDS.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));

  const activate = (id: TabId, focus = false) => {
    for (const tab of tabs) {
      const selected = tab.dataset.tab === id;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected && focus) tab.focus();
    }
    for (const panel of panels) {
      const on = panel.id === id;
      panel.hidden = !on;
      panel.setAttribute("aria-hidden", String(!on));
    }
    if (id === "bone-quiz" || id === "skull-quiz") {
      window.dispatchEvent(new Event("resize"));
    }
  };

  tablist.addEventListener("click", (event) => {
    const tab = (event.target as HTMLElement).closest<HTMLButtonElement>("[role='tab']");
    if (!tab?.dataset.tab || !isTabId(tab.dataset.tab)) return;
    activate(tab.dataset.tab);
    const nextHash = "#" + tab.dataset.tab;
    if (location.hash !== nextHash) history.replaceState(null, "", nextHash);
  });

  tablist.addEventListener("keydown", (event) => {
    const current = tabs.findIndex((tab) => tab.getAttribute("aria-selected") === "true");
    if (current < 0) return;
    let next = current;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (current + 1) % tabs.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (current - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    else return;
    event.preventDefault();
    const id = tabs[next]?.dataset.tab;
    if (id && isTabId(id)) {
      activate(id, true);
      const nextHash = "#" + id;
      if (location.hash !== nextHash) history.replaceState(null, "", nextHash);
    }
  });

  const fromHash = location.hash.replace("#", "");
  activate(isTabId(fromHash) ? fromHash : "flashcards");
  window.addEventListener("hashchange", () => {
    const id = location.hash.replace("#", "");
    if (isTabId(id)) activate(id);
  });
}

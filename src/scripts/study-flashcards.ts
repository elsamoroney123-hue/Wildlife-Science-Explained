/** Study flashcards (Study page): pick a group, guess, flip (3D), mark right/wrong, keep score. */
interface Card {
  id: string; cat: string; common: string; sci: string; type: string; info: string; where: string;
  iucn: { code: string; label: string; year: string | null; url: string };
  wiki: string;
  photo: { src: string; w: number; h: number; author: string; licence: string; file: string; cropped: boolean };
}

function shuffle<T>(a: T[]): T[] {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

/** scroll so the element sits just below the sticky site header */
function scrollToEl(el: HTMLElement, smooth: boolean) {
  const head = document.querySelector<HTMLElement>(".site-header");
  const hh = head && getComputedStyle(head).position === "sticky" ? head.getBoundingClientRect().height : 0;
  const top = el.getBoundingClientRect().top + window.scrollY - hh - 8;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top, behavior: smooth && !reduce ? "smooth" : "auto" });
}

export function initFlashcards() {
  const root = document.querySelector<HTMLElement>("[data-flashcards]");
  if (!root || root.dataset.ready) return;
  root.dataset.ready = "1";
  const all: Card[] = JSON.parse(root.querySelector("[data-fc-json]")?.textContent || "[]");
  const q = <T extends Element>(s: string) => root.querySelector<T>(s)!;
  const groupBtns = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-group]"));
  const play = q<HTMLElement>("[data-play]");
  const card = q<HTMLElement>("[data-card]");
  const front = q<HTMLElement>("[data-front]");
  const back = q<HTMLElement>("[data-back]");
  const photo = q<HTMLImageElement>("[data-photo]");
  const choices = q<HTMLElement>("[data-choices]");
  const hint = q<HTMLElement>("[data-hint]");
  const self = q<HTMLElement>("[data-self]");
  const next = q<HTMLButtonElement>("[data-next]");
  const verdict = q<HTMLElement>("[data-verdict]");
  const end = q<HTMLElement>("[data-end]");
  const actions = q<HTMLElement>("[data-actions]");
  const best: Record<string, number> = {};

  let deck: Card[] = [];
  let group = "";
  let i = 0;
  let right = 0;
  let wrong = 0;
  let flipped = false;
  let marked = false;
  let picked: string | null = null;

  const label = (g: string) => groupBtns.find((b) => b.dataset.group === g)?.querySelector(".fc-group-name")?.textContent || g;
  const score = () => {
    q<HTMLElement>("[data-score]").textContent = "✓ " + right + " right · ✗ " + wrong + " wrong";
    q<HTMLElement>("[data-progress]").textContent = label(group) + ": card " + Math.min(i + 1, deck.length) + " of " + deck.length;
  };

  function show() {
    const c = deck[i];
    flipped = false;
    marked = false;
    picked = null;
    card.classList.remove("is-flipped");
    back.setAttribute("aria-hidden", "true");
    front.removeAttribute("aria-hidden");
    card.dataset.type = c.cat;
    if (c.photo.src) {
      photo.src = c.photo.src;
      photo.hidden = false;
    } else {
      photo.removeAttribute("src");
      photo.hidden = true;
    }
    photo.width = c.photo.w;
    photo.height = c.photo.h;
    const chip = label(c.cat);
    q<HTMLElement>("[data-front-chip]").textContent = chip;
    q<HTMLElement>("[data-back-chip]").textContent = chip;
    // name choices: the right one plus three others from the same group
    const others = shuffle(all.filter((o) => o.cat === c.cat && o.id !== c.id)).slice(0, 3);
    choices.replaceChildren(
      ...shuffle([c, ...others]).map((o) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "fc-choice";
        b.textContent = o.common;
        b.dataset.id = o.id;
        b.addEventListener("click", (e) => {
          e.stopPropagation();
          if (flipped) return;
          picked = o.id;
          b.classList.add("is-picked");
          flip();
        });
        return b;
      }),
    );
    // back
    q<HTMLElement>("[data-name]").textContent = c.common;
    q<HTMLElement>("[data-sci]").textContent = c.sci;
    q<HTMLElement>("[data-type-text]").textContent = c.type;
    q<HTMLElement>("[data-where]").textContent = c.where;
    q<HTMLElement>("[data-info]").textContent = c.info;
    const iucn = q<HTMLAnchorElement>("[data-iucn]");
    const factsIucn = root!.querySelector<HTMLElement>("[data-facts-iucn]");
    iucn.dataset.code = c.iucn.code;
    if (c.iucn.url) {
      iucn.href = c.iucn.url;
      iucn.target = "_blank";
      iucn.rel = "noopener";
      iucn.textContent = c.iucn.label + " (" + c.iucn.code + (c.iucn.year ? ", assessed " + c.iucn.year : "") + ") ↗";
      iucn.setAttribute("aria-label", "IUCN Red List: " + c.iucn.label + (c.iucn.year ? ", assessed " + c.iucn.year : "") + ". Opens the species' Red List page in a new tab");
      if (factsIucn) factsIucn.hidden = false;
    } else {
      iucn.removeAttribute("href");
      iucn.removeAttribute("target");
      iucn.textContent = c.iucn.label + " (" + c.iucn.code + ")";
      iucn.setAttribute("aria-label", "IUCN Red List: " + c.iucn.label + ". This organism has not been assessed.");
      if (factsIucn) factsIucn.hidden = true;
    }
    const credit = q<HTMLAnchorElement>("[data-credit]");
    credit.href = c.photo.file;
    credit.textContent = c.photo.author + ", " + c.photo.licence + (c.photo.cropped ? " (cropped)" : "") + ", via Wikimedia Commons";
    q<HTMLAnchorElement>("[data-wiki]").href = c.wiki;
    verdict.textContent = "";
    verdict.className = "fc-verdict";
    hint.hidden = false;
    self.hidden = true;
    next.hidden = true;
    next.textContent = i === deck.length - 1 ? "See my score →" : "Next card →";
    score();
  }

  function mark(ok: boolean) {
    if (marked) return;
    marked = true;
    if (ok) right++;
    else wrong++;
    verdict.textContent = ok ? "✓ You got it right!" : "✗ Not this time. Now you know!";
    verdict.className = "fc-verdict " + (ok ? "is-right" : "is-wrong");
    self.hidden = true;
    next.hidden = false;
    score();
    next.focus({ preventScroll: true });
  }

  function flip() {
    if (flipped) return;
    flipped = true;
    card.classList.add("is-flipped");
    front.setAttribute("aria-hidden", "true");
    back.removeAttribute("aria-hidden");
    hint.hidden = true;
    const c = deck[i];
    if (picked) {
      const ok = picked === c.id;
      choices.querySelectorAll<HTMLButtonElement>(".fc-choice").forEach((b) => b.classList.toggle("is-answer", b.dataset.id === c.id));
      mark(ok);
      if (!ok) {
        const name = all.find((o) => o.id === picked)?.common;
        verdict.textContent = "✗ Not quite: you picked " + name + ".";
      }
    } else {
      self.hidden = false;
    }
  }

  function start(g: string) {
    group = g;
    deck = shuffle(all.filter((c) => c.cat === g));
    i = 0;
    right = 0;
    wrong = 0;
    groupBtns.forEach((b) => {
      const on = b.dataset.group === g;
      b.setAttribute("aria-pressed", String(on));
      b.setAttribute("aria-selected", String(on));
    });
    play.hidden = false;
    end.hidden = true;
    card.hidden = false;
    actions.hidden = false;
    show();
    scrollToEl(play, true);
  }

  function finish() {
    card.hidden = true;
    actions.hidden = true;
    end.hidden = false;
    best[group] = Math.max(best[group] ?? 0, right);
    q<HTMLElement>("[data-end-text]").textContent = "You got " + right + " out of " + deck.length + " " + label(group).toLowerCase() + " right.";
    const btn = groupBtns.find((b) => b.dataset.group === group);
    const done = btn?.querySelector<HTMLElement>("[data-done]");
    if (done) {
      done.hidden = false;
      done.textContent = "Best: " + best[group] + "/" + deck.length;
    }
    q<HTMLElement>("[data-progress]").textContent = label(group) + ": finished";
  }

  groupBtns.forEach((b) => b.addEventListener("click", () => start(b.dataset.group || "")));
  root.querySelectorAll<HTMLElement>("[data-flip]").forEach((el) => el.addEventListener("click", () => flip()));
  back.addEventListener("click", (e) => {
    // tapping the back (not a link) does nothing; flipping back is not needed
    if ((e.target as Element).closest("a")) return;
  });
  root.querySelectorAll<HTMLButtonElement>("[data-mark]").forEach((b) => b.addEventListener("click", () => mark(b.dataset.mark === "right")));
  next.addEventListener("click", () => {
    if (i >= deck.length - 1) return finish();
    i++;
    show();
    scrollToEl(play, false);
  });
  q<HTMLButtonElement>("[data-again]").addEventListener("click", () => start(group));
  q<HTMLButtonElement>("[data-choose]").addEventListener("click", () => {
    play.hidden = true;
    groupBtns[0]?.closest(".fc-groups")?.scrollIntoView({ block: "center" });
    groupBtns.find((b) => b.dataset.group === group)?.focus();
  });
}

/** 3D bone quiz (Study page): name a bone, the learner taps it on the skeleton (2D or 3D), right/wrong + score. */
interface Part { id: string; label: string }

function shuffle<T>(a: T[]): T[] {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

/** "Upper arm (humerus)" -> "upper arm (humerus)" for use mid-sentence */
const lc = (s: string) => (s.length > 1 && s[1] === s[1].toUpperCase() && /[A-Z]/.test(s[1]) ? s : s.charAt(0).toLowerCase() + s.slice(1));

function setupSet(panelWrap: HTMLElement) {
  const fig = panelWrap.querySelector<HTMLElement>("[data-bio-diagram]");
  if (!fig || panelWrap.dataset.ready) return;
  panelWrap.dataset.ready = "1";
  const parts: Part[] = JSON.parse(fig.dataset.parts || "[]");
  const target = panelWrap.querySelector<HTMLElement>("[data-bq-target]")!;
  const feedback = panelWrap.querySelector<HTMLElement>("[data-bq-feedback]")!;
  const scoreEl = panelWrap.querySelector<HTMLElement>("[data-bq-score]")!;
  const next = panelWrap.querySelector<HTMLButtonElement>("[data-bq-next]")!;
  const skip = panelWrap.querySelector<HTMLButtonElement>("[data-bq-skip]")!;
  const groups = () => Array.from(fig.querySelectorAll<SVGGElement>(".bio-svg [data-part]"));
  let order: Part[] = [];
  let i = 0;
  let right = 0;
  let wrong = 0;
  let answered = false;
  let done = false;

  const light = (correct: string, wrongId?: string) => {
    groups().forEach((g) => {
      g.classList.toggle("is-on", g.dataset.part === correct);
      g.classList.toggle("is-wrong", !!wrongId && g.dataset.part === wrongId);
    });
  };
  const clear = () => groups().forEach((g) => g.classList.remove("is-on", "is-wrong"));
  const score = () => {
    scoreEl.textContent = "✓ " + right + " right · ✗ " + wrong + " wrong · bone " + Math.min(i + 1, order.length) + " of " + order.length;
  };
  function ask() {
    answered = false;
    clear();
    target.textContent = order[i].label;
    feedback.textContent = "Tap that bone on the skeleton.";
    feedback.className = "bq-feedback";
    next.hidden = true;
    skip.hidden = false;
    score();
  }
  function restart() {
    order = shuffle(parts);
    i = 0;
    right = 0;
    wrong = 0;
    next.textContent = "Next bone →";
    ask();
  }
  function answer(id: string) {
    if (answered) return;
    answered = true;
    const want = order[i];
    const got = parts.find((p) => p.id === id);
    if (id === want.id) {
      right++;
      feedback.textContent = "✓ Right! You found the " + lc(want.label) + ".";
      feedback.className = "bq-feedback is-right";
      light(want.id);
    } else {
      wrong++;
      feedback.textContent = "✗ Wrong: you tapped the " + lc(got?.label ?? "wrong bone") + ". The right answer, the " + lc(want.label) + ", is now lit up in pink.";
      feedback.className = "bq-feedback is-wrong";
      light(want.id, id);
    }
    skip.hidden = true;
    next.hidden = false;
    next.textContent = i >= order.length - 1 ? "Finish →" : "Next bone →";
    score();
  }

  // Taps on the 2D drawing and on the 3D model both arrive as a click on the bone's <g data-part> (bio-3d.ts dispatches it).
  fig.addEventListener("click", (e) => {
    const g = (e.target as Element | null)?.closest?.("[data-part]") as SVGGElement | null;
    if (!g || !fig.contains(g)) return;
    const id = g.dataset.part || "";
    if (!parts.some((p) => p.id === id)) return;
    // bio-diagram.ts highlights the tapped bone first; set the quiz highlight after it
    setTimeout(() => {
      if (done) return;
      if (answered) {
        const want = order[i];
        light(want.id, feedback.classList.contains("is-wrong") ? groups().find((x) => x.classList.contains("is-wrong"))?.dataset.part : undefined);
        return;
      }
      answer(id);
    }, 0);
  });
  next.addEventListener("click", () => {
    if (done) {
      done = false;
      restart();
      return;
    }
    if (i >= order.length - 1) {
      done = true;
      clear();
      target.textContent = "all done!";
      feedback.textContent = "You found " + right + " out of " + order.length + " bones.";
      feedback.className = "bq-feedback is-right";
      next.textContent = "Play again ↺";
      skip.hidden = true;
      scoreEl.textContent = "✓ " + right + " right · ✗ " + wrong + " wrong";
      return;
    }
    i++;
    ask();
  });
  skip.addEventListener("click", () => {
    if (answered) return;
    answered = true;
    wrong++;
    const want = order[i];
    feedback.textContent = "Here it is: the " + lc(want.label) + " is lit up in pink (counted as wrong).";
    feedback.className = "bq-feedback is-wrong";
    light(want.id);
    skip.hidden = true;
    next.hidden = false;
    score();
  });
  restart();
}

export function initBoneQuiz() {
  const root = document.querySelector<HTMLElement>("[data-bone-quiz]");
  if (!root || root.dataset.ready) return;
  root.dataset.ready = "1";
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-set]"));
  const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-set-panel]"));
  panels.forEach(setupSet);
  tabs.forEach((t) =>
    t.addEventListener("click", () => {
      tabs.forEach((x) => {
        const on = x === t;
        x.setAttribute("aria-pressed", String(on));
        x.setAttribute("aria-selected", String(on));
      });
      panels.forEach((p) => (p.hidden = p.dataset.setPanel !== t.dataset.set));
      window.dispatchEvent(new Event("resize"));
    }),
  );
}

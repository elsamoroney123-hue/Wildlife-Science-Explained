import { initSkullViewer, skullParts, type SkullKind, type SkullViewer } from "./skull-3d";

function shuffle<T>(a: T[]): T[] {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

export function initSkullQuiz() {
  const root = document.querySelector<HTMLElement>("[data-skull-quiz]");
  if (!root || root.dataset.ready) return;
  root.dataset.ready = "1";
  const stage = root.querySelector<HTMLElement>("[data-skull-stage]")!;
  const target = root.querySelector<HTMLElement>("[data-sq-target]")!;
  const feedback = root.querySelector<HTMLElement>("[data-sq-feedback]")!;
  const scoreEl = root.querySelector<HTMLElement>("[data-sq-score]")!;
  const next = root.querySelector<HTMLButtonElement>("[data-sq-next]")!;
  const skip = root.querySelector<HTMLButtonElement>("[data-sq-skip]")!;
  const partsBox = root.querySelector<HTMLElement>("[data-sq-parts]")!;
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-skull]"));

  let kind: SkullKind = "fox";
  let viewer: SkullViewer | null = null;
  let order = skullParts.fox;
  let i = 0;
  let right = 0;
  let wrong = 0;
  let answered = false;
  let done = false;

  const score = () => {
    scoreEl.textContent = "✓ " + right + " right · ✗ " + wrong + " wrong · part " + Math.min(i + 1, order.length) + " of " + order.length;
  };
  const ask = () => {
    answered = false;
    viewer?.highlight(null);
    target.textContent = order[i].label;
    feedback.textContent = "Tap that part on the 3D skull.";
    feedback.className = "bq-feedback";
    next.hidden = true;
    skip.hidden = false;
    score();
  };
  const restart = () => {
    order = shuffle(skullParts[kind]);
    i = 0; right = 0; wrong = 0; done = false;
    next.textContent = "Next part →";
    ask();
  };
  const fillParts = () => {
    partsBox.innerHTML = "";
    for (const p of skullParts[kind]) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "bio-part-btn";
      b.textContent = p.label;
      b.addEventListener("click", () => answer(p.id));
      partsBox.appendChild(b);
    }
  };
  const mount = () => {
    stage.replaceChildren();
    viewer = initSkullViewer(stage, kind, (id) => answer(id));
    fillParts();
    restart();
  };
  function answer(id: string) {
    if (done) return;
    if (answered) {
      viewer?.highlight(order[i].id, feedback.classList.contains("is-wrong") ? id : undefined);
      return;
    }
    answered = true;
    const want = order[i];
    const got = skullParts[kind].find((p) => p.id === id);
    if (id === want.id) {
      right++;
      feedback.textContent = "✓ Right! " + want.info;
      feedback.className = "bq-feedback is-right";
      viewer?.highlight(want.id);
    } else {
      wrong++;
      feedback.textContent = "✗ You tapped the " + (got?.label.toLowerCase() ?? "wrong part") + ". The " + want.label.toLowerCase() + " is now highlighted. " + want.info;
      feedback.className = "bq-feedback is-wrong";
      viewer?.highlight(want.id, id);
    }
    skip.hidden = true;
    next.hidden = false;
    next.textContent = i >= order.length - 1 ? "Finish →" : "Next part →";
    score();
  }

  next.addEventListener("click", () => {
    if (done) { restart(); return; }
    if (i >= order.length - 1) {
      done = true;
      viewer?.highlight(null);
      target.textContent = "all done!";
      feedback.textContent = "You found " + right + " out of " + order.length + " parts on this skull.";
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
    feedback.textContent = "Here it is: the " + want.label.toLowerCase() + " is highlighted. " + want.info;
    feedback.className = "bq-feedback is-wrong";
    viewer?.highlight(want.id);
    skip.hidden = true;
    next.hidden = false;
    score();
  });
  root.querySelector("[data-sq-zoom-in]")?.addEventListener("click", () => viewer?.zoomBy(1.18));
  root.querySelector("[data-sq-zoom-out]")?.addEventListener("click", () => viewer?.zoomBy(1 / 1.18));
  root.querySelector("[data-sq-reset]")?.addEventListener("click", () => viewer?.reset());
  tabs.forEach((t) => t.addEventListener("click", () => {
    kind = (t.dataset.skull as SkullKind) || "fox";
    tabs.forEach((x) => x.setAttribute("aria-pressed", String(x === t)));
    mount();
  }));
  mount();
}

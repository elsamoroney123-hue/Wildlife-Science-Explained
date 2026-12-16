/** Behaviour for the Biology diagrams: select parts, egg formation, two-breath airflow, and loading the 3D models. */
interface Part { id: string; label: string; info: string; group: string; sex?: "f" | "m" }

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

function animateAlong(el: SVGGraphicsElement, path: SVGPathElement, from: number, to: number, ms: number, asCircle: boolean): Promise<void> {
  return new Promise((resolve) => {
    const place = (len: number) => {
      const p = path.getPointAtLength(len);
      if (asCircle) {
        el.setAttribute("cx", String(p.x));
        el.setAttribute("cy", String(p.y));
      } else el.setAttribute("transform", "translate(" + p.x + " " + p.y + ")");
    };
    if (reduceMotion() || ms <= 0) {
      place(to);
      resolve();
      return;
    }
    const t0 = performance.now();
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / ms);
      const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      place(from + (to - from) * e);
      if (k < 1) requestAnimationFrame(tick);
      else resolve();
    };
    requestAnimationFrame(tick);
  });
}

function setup(fig: HTMLElement) {
  if (fig.dataset.ready) return;
  fig.dataset.ready = "1";
  const parts: Part[] = JSON.parse(fig.dataset.parts || "[]");
  const notes: Record<string, string> = JSON.parse(fig.dataset.notes || "{}");
  const byId = new Map(parts.map((p) => [p.id, p]));
  const svgParts = Array.from(fig.querySelectorAll<SVGGElement>(".bio-svg [data-part]"));
  const btns = Array.from(fig.querySelectorAll<HTMLButtonElement>(".bio-part-btn"));
  const label = fig.querySelector<HTMLElement>("[data-info-label]")!;
  const text = fig.querySelector<HTMLElement>("[data-info-text]")!;
  const note = fig.querySelector<HTMLElement>("[data-info-note]")!;
  const noteText = fig.querySelector<HTMLElement>("[data-info-note-text]")!;
  const sexBtns = Array.from(fig.querySelectorAll<HTMLButtonElement>("[data-sex-btn]"));

  const highlight = (ids: string[]) => {
    svgParts.forEach((g) => g.classList.toggle("is-on", ids.includes(g.dataset.part || "")));
    btns.forEach((b) => b.setAttribute("aria-pressed", String(ids.includes(b.dataset.target || ""))));
  };
  function setSex(sex: string) {
    fig.dataset.sex = sex;
    sexBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.sexBtn === sex)));
    btns.forEach((b) => {
      if (b.dataset.sex) b.hidden = b.dataset.sex !== sex;
    });
    const egg = fig.querySelector<HTMLElement>("[data-egg-controls]");
    if (egg) egg.hidden = sex !== "f";
  }
  const select = (id: string) => {
    const p = byId.get(id);
    if (!p) return;
    if (p.sex && fig.dataset.sex && fig.dataset.sex !== p.sex) setSex(p.sex);
    highlight([id]);
    label.textContent = p.label;
    text.textContent = p.info;
    if (notes[id]) {
      noteText.textContent = notes[id];
      note.hidden = false;
    } else note.hidden = true;
  };

  svgParts.forEach((g) => {
    const p = byId.get(g.dataset.part || "");
    if (!p) {
      g.classList.add("is-static");
      return;
    }
    g.setAttribute("tabindex", "0");
    g.setAttribute("role", "button");
    g.setAttribute("aria-label", p.label);
    g.addEventListener("click", () => select(p.id));
    g.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        select(p.id);
      }
    });
  });
  btns.forEach((b) => b.addEventListener("click", () => select(b.dataset.target || "")));
  sexBtns.forEach((b) =>
    b.addEventListener("click", () => {
      setSex(b.dataset.sexBtn || "f");
      select(b.dataset.sexBtn === "m" ? "testes" : "ovary");
    }),
  );

  // ---- egg formation ----
  const eggNext = fig.querySelector<HTMLButtonElement>("[data-egg-next]");
  if (eggNext) {
    const egg = fig.querySelector<SVGGElement>("[data-egg]")!;
    const track = fig.querySelector<SVGPathElement>(".egg-track")!;
    const step = fig.querySelector<HTMLElement>("[data-step]")!;
    const total = track.getTotalLength();
    const nearest = (x: number, y: number) => {
      let best = 0, bd = Infinity;
      for (let l = 0; l <= total; l += 2) {
        const p = track.getPointAtLength(l);
        const d = (p.x - x) ** 2 + (p.y - y) ** 2;
        if (d < bd) { bd = d; best = l; }
      }
      return best;
    };
    const stages = [
      { part: "ovary", at: [452, 306], egg: "0", say: "1 · Ovulation: a ripe yolk (ovum) is released from the left ovary." },
      { part: "infundibulum", at: [446, 330], egg: "0", say: "2 · Infundibulum (about 15 min in a hen): the yolk is caught, and fertilised here if sperm are present." },
      { part: "magnum", at: [410, 386], egg: "1", say: "3 · Magnum (about 3 h): albumen (egg white) and the chalazae cords are added." },
      { part: "isthmus", at: [502, 368], egg: "2", say: "4 · Isthmus (a little over 1 h): two shell membranes wrap the egg." },
      { part: "shell-gland", at: [534, 368], egg: "3", say: "5 · Shell gland (about 20 to 21 h): the calcium shell, pigment and cuticle are added." },
      { part: "vagina", at: [560, 366], egg: "3", say: "6 · Vagina: the finished egg turns, ready to be laid." },
      { part: "cloaca", at: [584, 368], egg: "4", say: "7 · Laid through the cloaca. In a hen the whole trip takes about 24 to 26 hours." },
    ];
    const lens = stages.map((s) => nearest(s.at[0], s.at[1]));
    let i = -1, busy = false, cur = lens[0];
    const go = async (to: number) => {
      if (busy || to < 0 || to >= stages.length) return;
      busy = true;
      if (to === 0) { cur = lens[0]; egg.setAttribute("data-stage", "0"); }
      egg.classList.add("is-shown");
      const s = stages[to];
      select(s.part);
      step.textContent = s.say;
      const target = lens[to];
      await animateAlong(egg, track, cur, target, Math.min(1400, 300 + Math.abs(target - cur) * 6), false);
      cur = target;
      egg.setAttribute("data-stage", s.egg);
      i = to;
      busy = false;
    };
    egg.setAttribute("transform", "translate(452 306)");
    eggNext.addEventListener("click", () => go(i + 1 >= stages.length ? 0 : i + 1));
    fig.querySelector("[data-egg-prev]")?.addEventListener("click", () => go(Math.max(0, i - 1)));
    fig.querySelector("[data-egg-play]")?.addEventListener("click", async () => {
      if (busy) return;
      for (let k = 0; k < stages.length; k++) {
        await go(k);
        await wait(reduceMotion() ? 400 : 900);
      }
    });
  }

  // ---- two-breath airflow ----
  const play = fig.querySelector<HTMLButtonElement>("[data-breath-play]");
  if (play) {
    const stepBtn = fig.querySelector<HTMLButtonElement>("[data-breath-step]")!;
    const step = fig.querySelector<HTMLElement>("[data-step]")!;
    const path = (n: string) => fig.querySelector<SVGPathElement>("#" + fig.id + "-" + n)!;
    const A = fig.querySelector<SVGCircleElement>('[data-parcel="a"]')!;
    const B = fig.querySelector<SVGCircleElement>('[data-parcel="b"]')!;
    const post = ["sac-post-thoracic", "sac-abdominal"];
    const ant = ["sac-cervical", "sac-clavicular", "sac-ant-thoracic"];
    type Move = [SVGCircleElement, string];
    const steps: { phase: string; say: string; hi: string[]; moves: Move[] }[] = [
      { phase: "inhale", say: "Breath 1, in: fresh air (pink) goes down the trachea, past the syrinx and mostly into the back air sacs. It does not enter the lungs yet.", hi: [...post, "trachea"], moves: [[A, "in1"]] },
      { phase: "exhale", say: "Breath 1, out: the back air sacs squeeze, pushing that air forward through the lungs, where oxygen is taken up.", hi: ["lungs", ...post], moves: [[A, "ex1"]] },
      { phase: "inhale", say: "Breath 2, in: the used pink air moves on into the front air sacs while a new parcel (blue) fills the back sacs.", hi: [...ant, ...post], moves: [[A, "in2"], [B, "in1"]] },
      { phase: "exhale", say: "Breath 2, out: the pink air leaves through the trachea as blue goes through the lungs. Air always crosses the lungs in the same direction.", hi: ["lungs", ...ant, "trachea"], moves: [[A, "ex2"], [B, "ex1"]] },
    ];
    let k = 0, busy = false;
    const run = async (n: number) => {
      busy = true;
      const s = steps[n];
      if (n === 0) [A, B].forEach((c) => c.classList.remove("is-shown"));
      fig.dataset.phase = s.phase;
      highlight(s.hi);
      label.textContent = s.phase === "inhale" ? "Breathing in" : "Breathing out";
      text.textContent = s.say;
      note.hidden = true;
      step.textContent = "Step " + (n + 1) + " of 4";
      await Promise.all(
        s.moves.map(([c, nme]) => {
          const p = path(nme);
          c.classList.add("is-shown");
          return animateAlong(c, p, 0, p.getTotalLength(), 1700, true);
        }),
      );
      if (n === 3) A.classList.remove("is-shown");
      busy = false;
    };
    play.addEventListener("click", async () => {
      if (busy) return;
      play.setAttribute("aria-pressed", "true");
      for (let n = 0; n < 4; n++) { await run(n); await wait(reduceMotion() ? 600 : 500); }
      play.setAttribute("aria-pressed", "false");
      fig.dataset.phase = "";
      k = 0;
      stepBtn.textContent = "Step through";
    });
    stepBtn.addEventListener("click", async () => {
      if (busy) return;
      await run(k);
      k = (k + 1) % 4;
      stepBtn.textContent = k === 0 ? "Step through again" : "Next step";
    });
  }
}

/** Load the 3D version of each diagram when it comes near the screen (keeps the page light until then). */
function setup3d(figs: HTMLElement[]) {
  if (!figs.length || !("IntersectionObserver" in window)) return;
  const probe = document.createElement("canvas");
  if (!(probe.getContext("webgl2") || probe.getContext("webgl"))) return; // flat drawings stay
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        import("./bio-3d")
          .then((m) => m.init3d(en.target as HTMLElement))
          .catch((err) => console.warn("3D diagram unavailable", err));
      });
    },
    { rootMargin: "400px 0px" },
  );
  figs.forEach((f) => io.observe(f));
}

export function initBioDiagrams() {
  const figs = Array.from(document.querySelectorAll<HTMLElement>("[data-bio-diagram]"));
  figs.forEach(setup);
  setup3d(figs);
}

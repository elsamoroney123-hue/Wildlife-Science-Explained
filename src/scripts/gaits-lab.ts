import { gaits, gaitScenarios, type GaitId } from "../data/gaits";
import { FRONT_FILL, HIND_FILL, placePrint, type TrailPrint } from "../lib/gaitPrints";

const root = document.querySelector<HTMLElement>("[data-gaits]");
if (root) {
  const svg = root.querySelector<SVGSVGElement>("[data-gait-svg]")!;
  const info = root.querySelector<HTMLElement>("[data-gait-info]")!;
  const practice = root.querySelector<HTMLElement>("[data-gait-practice]")!;
  let current: GaitId = "walk";
  let qi = 0;
  let score = 0;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const trailFor = (id: GaitId): TrailPrint[] => {
    if (id === "walk") {
      const pts: TrailPrint[] = [];
      for (let i = 0; i < 5; i++) {
        const x = 88 + i * 118;
        pts.push({ x, y: 148, kind: "canid", scale: 1.62, rot: -3 });
        pts.push({ x: x + 22, y: 150, kind: "canid", hind: true, scale: 1.55, rot: 2 });
      }
      return pts;
    }
    if (id === "trot") {
      const pts: TrailPrint[] = [];
      for (let i = 0; i < 6; i++) {
        pts.push({
          x: 86 + i * 100,
          y: i % 2 ? 188 : 112,
          kind: "canid",
          hind: i % 2 === 1,
          rot: i % 2 ? 10 : -10,
          scale: 1.42,
        });
      }
      return pts;
    }
    if (id === "bound") {
      const pts: TrailPrint[] = [];
      for (let i = 0; i < 3; i++) {
        const x = 78 + i * 200;
        pts.push({ x, y: 112, kind: "mustelid", scale: 1.28 });
        pts.push({ x: x + 28, y: 176, kind: "mustelid", scale: 1.28 });
        pts.push({ x: x + 62, y: 118, kind: "mustelid", hind: true, scale: 1.32 });
        pts.push({ x: x + 90, y: 182, kind: "mustelid", hind: true, scale: 1.32 });
      }
      return pts;
    }
    if (id === "gallop") {
      const pts: TrailPrint[] = [];
      for (let i = 0; i < 3; i++) {
        const x = 70 + i * 210;
        // Classic rabbit Y: two small staggered fores behind, two large hinds ahead.
        pts.push({ x, y: 128, kind: "lagomorph-fore", scale: 1.28 });
        pts.push({ x: x + 26, y: 176, kind: "lagomorph-fore", scale: 1.28 });
        pts.push({ x: x + 92, y: 108, kind: "lagomorph-hind", hind: true, scale: 1.38 });
        pts.push({ x: x + 118, y: 158, kind: "lagomorph-hind", hind: true, scale: 1.38 });
      }
      return pts;
    }
    const pts: TrailPrint[] = [];
    for (let i = 0; i < 5; i++) {
      const left = i % 2 === 0;
      pts.push({
        x: 96 + i * 112,
        y: left ? 100 : 204,
        kind: "badger",
        hind: !left,
        rot: left ? 18 : -18,
        scale: 1.18,
      });
    }
    return pts;
  };

  const addLabel = (svgEl: SVGSVGElement, x: number, y: number, text: string, anchor = "middle") => {
    const t = document.createElementNS("http://www.w3.org/2000/svg", "text");
    t.setAttribute("x", String(x));
    t.setAttribute("y", String(y));
    t.setAttribute("text-anchor", anchor);
    t.setAttribute("class", "gait-label");
    t.textContent = text;
    svgEl.appendChild(t);
  };

  const addBracket = (svgEl: SVGSVGElement, x1: number, y1: number, x2: number, y2: number) => {
    const line = document.createElementNS("http://www.w3.org/2000/svg", "path");
    if (y1 === y2) {
      line.setAttribute("d", `M ${x1} ${y1 - 7} V ${y1} H ${x2} V ${y2 - 7}`);
    } else {
      line.setAttribute("d", `M ${x1 - 7} ${y1} H ${x1} V ${y2} H ${x2 - 7}`);
    }
    line.setAttribute("class", "gait-bracket");
    svgEl.appendChild(line);
  };

  const drawTrail = (svgEl: SVGSVGElement, id: GaitId, animate: boolean) => {
    svgEl.replaceChildren();
    const ns = "http://www.w3.org/2000/svg";
    const bg = document.createElementNS(ns, "rect");
    bg.setAttribute("x", "0");
    bg.setAttribute("y", "0");
    bg.setAttribute("width", "760");
    bg.setAttribute("height", "320");
    bg.setAttribute("fill", "#F6F2EB");
    svgEl.appendChild(bg);

    const mid = document.createElementNS(ns, "line");
    mid.setAttribute("x1", "28");
    mid.setAttribute("y1", "150");
    mid.setAttribute("x2", "700");
    mid.setAttribute("y2", "150");
    mid.setAttribute("class", "gait-midline");
    svgEl.appendChild(mid);

    addLabel(svgEl, 732, 32, "Direction of travel →", "end");

    const prints = trailFor(id);
    prints.forEach((p, i) => {
      const node = placePrint(p, p.hind ? HIND_FILL : FRONT_FILL);
      if (animate && !reduceMotion) {
        node.style.opacity = "0";
        window.setTimeout(() => { node.style.transition = "opacity .25s"; node.style.opacity = "1"; }, i * 70);
      }
      svgEl.appendChild(node);
    });

    if (id === "walk" || id === "trot") {
      addBracket(svgEl, 88, 268, 206, 268);
      addLabel(svgEl, 147, 294, "Stride");
      addBracket(svgEl, 718, id === "trot" ? 112 : 132, 718, id === "trot" ? 188 : 168);
      addLabel(svgEl, 700, 96, "Straddle", "end");
    } else if (id === "bound") {
      addBracket(svgEl, 168, 268, 278, 268);
      addLabel(svgEl, 223, 292, "Leap gap");
      addBracket(svgEl, 718, 112, 718, 182);
      addLabel(svgEl, 700, 96, "Straddle", "end");
    } else if (id === "gallop") {
      addBracket(svgEl, 162, 268, 280, 268);
      addLabel(svgEl, 221, 292, "Stride");
      addLabel(svgEl, 168, 78, "Hind feet land ahead");
    } else {
      addBracket(svgEl, 96, 268, 208, 268);
      addLabel(svgEl, 152, 292, "Stride");
      addBracket(svgEl, 718, 100, 718, 204);
      addLabel(svgEl, 700, 84, "Straddle", "end");
    }
  };

  const draw = () => {
    drawTrail(svg, current, true);
    const g = gaits.find((x) => x.id === current)!;
    info.replaceChildren();
    const h = document.createElement("h2");
    h.textContent = g.title;
    const p = document.createElement("p");
    p.textContent = g.summary + " Typical animals: " + g.animals + ".";
    const s = document.createElement("p");
    s.textContent = g.stride + " " + g.straddle;
    info.append(h, p, s);
  };

  root.querySelectorAll<HTMLButtonElement>("[data-gait]").forEach((btn) => {
    btn.addEventListener("click", () => {
      current = (btn.dataset.gait as GaitId) || "walk";
      root.querySelectorAll("[data-gait]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      draw();
    });
  });

  const paintQ = () => {
    practice.replaceChildren();
    if (qi >= gaitScenarios.length) {
      const p = document.createElement("p");
      p.textContent = "Practice complete: " + score + " of " + gaitScenarios.length + " trails read correctly.";
      const again = document.createElement("button");
      again.className = "ft-btn";
      again.type = "button";
      again.textContent = "Try again";
      again.addEventListener("click", () => { qi = 0; score = 0; paintQ(); });
      practice.append(p, again);
      return;
    }
    const q = gaitScenarios[qi];
    const quiz = document.createElementNS("http://www.w3.org/2000/svg", "svg") as SVGSVGElement;
    quiz.setAttribute("class", "gait-svg gait-svg--quiz");
    quiz.setAttribute("viewBox", "0 0 760 320");
    quiz.setAttribute("role", "img");
    quiz.setAttribute("aria-label", "Trail of animal footprints to identify");
    drawTrail(quiz, q.answer, false);
    practice.appendChild(quiz);
    const p = document.createElement("p");
    p.className = "key-q";
    p.textContent = q.prompt;
    practice.appendChild(p);
    const row = document.createElement("div");
    row.className = "ft-controls";
    gaits.forEach((g) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "ft-btn";
      b.textContent = g.title;
      b.addEventListener("click", () => {
        const ok = g.id === q.answer;
        if (ok) score++;
        const why = document.createElement("p");
        why.textContent = (ok ? "Yes. " : "Not quite. ") + q.why;
        practice.appendChild(why);
        window.setTimeout(() => { qi++; paintQ(); }, 1400);
      });
      row.appendChild(b);
    });
    practice.appendChild(row);
  };

  draw();
  paintQ();
}

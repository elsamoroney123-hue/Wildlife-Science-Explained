import { gaits, gaitScenarios, type GaitId } from "../data/gaits";

const root = document.querySelector<HTMLElement>("[data-gaits]");
if (root) {
  const svg = root.querySelector<SVGSVGElement>("[data-gait-svg]")!;
  const info = root.querySelector<HTMLElement>("[data-gait-info]")!;
  const practice = root.querySelector<HTMLElement>("[data-gait-practice]")!;
  let current: GaitId = "walk";
  let qi = 0;
  let score = 0;

  const prints = (id: GaitId) => {
    const pts: { x: number; y: number; hind?: boolean }[] = [];
    if (id === "walk") {
      for (let i = 0; i < 8; i++) pts.push({ x: 40 + i * 70, y: 90 + (i % 2) * 4 });
    } else if (id === "trot") {
      for (let i = 0; i < 8; i++) pts.push({ x: 36 + i * 74, y: 78 + (i % 2) * 28 });
    } else if (id === "bound") {
      for (let i = 0; i < 4; i++) {
        pts.push({ x: 50 + i * 140, y: 70 }, { x: 78 + i * 140, y: 108 });
      }
    } else if (id === "gallop") {
      for (let i = 0; i < 4; i++) {
        pts.push({ x: 40 + i * 150, y: 108 }, { x: 62 + i * 150, y: 118 });
        pts.push({ x: 96 + i * 150, y: 62, hind: true }, { x: 124 + i * 150, y: 78, hind: true });
      }
    } else {
      for (let i = 0; i < 8; i++) pts.push({ x: 40 + i * 70, y: i % 2 ? 128 : 52 });
    }
    return pts;
  };

  const draw = () => {
    svg.replaceChildren();
    const ns = "http://www.w3.org/2000/svg";
    prints(current).forEach((p, i) => {
      const e = document.createElementNS(ns, "ellipse");
      e.setAttribute("cx", String(p.x));
      e.setAttribute("cy", String(p.y));
      e.setAttribute("rx", p.hind ? "11" : "8");
      e.setAttribute("ry", p.hind ? "16" : "12");
      e.setAttribute("fill", p.hind ? "#BD7958" : "#2F362F");
      e.style.opacity = "0";
      svg.appendChild(e);
      window.setTimeout(() => { e.style.transition = "opacity .25s"; e.style.opacity = "1"; }, i * 90);
    });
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

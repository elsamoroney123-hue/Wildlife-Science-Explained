/** Detection Dog Scent Lab: drifting plume, search patterns, and a short double-blind trial. */

type Terrain = "meadow" | "woodland" | "scrub";
type Pattern = "quarter" | "downwind";

const canvas = document.querySelector<HTMLCanvasElement>("[data-scent-canvas]");
if (canvas) {
  const ctx = canvas.getContext("2d")!;
  const windDir = document.querySelector<HTMLInputElement>("[data-wind-dir]")!;
  const windSpd = document.querySelector<HTMLInputElement>("[data-wind-spd]")!;
  const terrain = document.querySelector<HTMLSelectElement>("[data-terrain]")!;
  const targetSel = document.querySelector<HTMLSelectElement>("[data-target]")!;
  const patternBtns = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-pattern]"));
  const playBtn = document.querySelector<HTMLButtonElement>("[data-play-search]")!;
  const status = document.querySelector<HTMLElement>("[data-scent-status]")!;
  const dirOut = document.querySelector<HTMLElement>("[data-wind-dir-out]")!;
  const spdOut = document.querySelector<HTMLElement>("[data-wind-spd-out]")!;

  let pattern: Pattern = "quarter";
  let t = 0;
  let playing = false;
  let dogT = 0;

  const W = () => canvas.width;
  const H = () => canvas.height;

  const resize = () => {
    const cssW = Math.min(760, canvas.parentElement?.clientWidth || 720);
    canvas.width = Math.round(cssW * 2);
    canvas.height = Math.round(cssW * 0.58 * 2);
    canvas.style.width = cssW + "px";
    canvas.style.height = Math.round(cssW * 0.58) + "px";
  };

  const turb = () => (terrain.value === "woodland" ? 1.35 : terrain.value === "scrub" ? 1.1 : 0.7);

  const draw = () => {
    const w = W(), h = H();
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = terrain.value === "woodland" ? "#d5ddd0" : terrain.value === "scrub" ? "#e4dcc8" : "#e7edd8";
    ctx.fillRect(0, 0, w, h);
    if (terrain.value !== "meadow") {
      ctx.fillStyle = terrain.value === "woodland" ? "rgba(47,54,47,0.12)" : "rgba(122,142,122,0.18)";
      for (let i = 0; i < 18; i++) {
        const x = ((i * 97) % w);
        const y = ((i * 53) % h);
        ctx.beginPath();
        ctx.ellipse(x, y, 18 + (i % 5) * 4, 10, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const srcX = w * 0.78;
    const srcY = h * 0.52;
    const ang = (Number(windDir.value) * Math.PI) / 180;
    const speed = Number(windSpd.value);
    const spread = 0.18 + turb() * 0.12 + speed * 0.012;

    ctx.save();
    ctx.translate(srcX, srcY);
    ctx.rotate(ang + Math.PI);
    for (let i = 0; i < 46; i++) {
      const dist = 18 + i * (10 + speed * 0.7);
      const wobble = Math.sin(t * 0.04 + i * 0.45) * dist * spread * 0.35;
      const width = 10 + dist * spread;
      ctx.fillStyle = `rgba(189, 121, 88, ${0.16 - i * 0.0025})`;
      ctx.beginPath();
      ctx.ellipse(-dist, wobble, width * 0.55, width * 0.28, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    ctx.fillStyle = "#2F362F";
    ctx.beginPath();
    ctx.arc(srcX, srcY, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = "22px Source Sans 3, sans-serif";
    ctx.fillText(targetSel.options[targetSel.selectedIndex].text, srcX - 70, srcY + 32);

    ctx.strokeStyle = "#2F362F";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(48, 48);
    ctx.lineTo(48 + Math.cos(ang) * (28 + speed * 3), 48 + Math.sin(ang) * (28 + speed * 3));
    ctx.stroke();
    ctx.fillText("Wind", 36, 36);

    const path = dogPath(w, h, srcX, srcY, ang);
    ctx.strokeStyle = "#7A8E7A";
    ctx.lineWidth = 4;
    ctx.beginPath();
    path.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
    ctx.stroke();

    const dog = path[Math.min(path.length - 1, Math.floor(dogT * (path.length - 1)))];
    ctx.fillStyle = "#BD7958";
    ctx.beginPath();
    ctx.arc(dog.x, dog.y, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#2F362F";
    ctx.fillText("Dog", dog.x + 14, dog.y - 8);
  };

  const dogPath = (w: number, h: number, srcX: number, srcY: number, ang: number) => {
    const pts: { x: number; y: number }[] = [];
    if (pattern === "quarter") {
      for (let i = 0; i <= 40; i++) {
        const x = 40 + (i / 40) * (w * 0.55);
        const y = h * 0.78 - Math.sin(i * 0.7) * 46;
        pts.push({ x, y });
      }
      pts.push({ x: srcX - Math.cos(ang) * 80, y: srcY - Math.sin(ang) * 80 });
      pts.push({ x: srcX, y: srcY });
    } else {
      for (let i = 0; i <= 28; i++) {
        pts.push({ x: srcX - Math.cos(ang) * (220 - i * 7), y: srcY - Math.sin(ang) * (220 - i * 7) + Math.sin(i) * 8 });
      }
    }
    return pts;
  };

  const tick = () => {
    t += 1;
    if (playing) {
      dogT = Math.min(1, dogT + 0.012);
      if (dogT >= 1) {
        playing = false;
        status.textContent = pattern === "quarter"
          ? "The dog quarters across the wind, catches the edge of the plume, then works up the cone to the source."
          : "A downwind approach follows the plume from the dilute far end back towards the hidden target.";
      }
    }
    draw();
    requestAnimationFrame(tick);
  };

  const syncLabels = () => {
    dirOut.textContent = windDir.value + "°";
    spdOut.textContent = windSpd.value + " km/h";
  };

  patternBtns.forEach((btn) => btn.addEventListener("click", () => {
    pattern = (btn.dataset.pattern as Pattern) || "quarter";
    patternBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    dogT = 0;
    status.textContent = pattern === "quarter"
      ? "Quartering: the dog zigzags across the wind so it is more likely to cut the scent cone."
      : "Downwind approach: the dog starts where the plume is widest and follows increasing odour towards the source.";
  }));
  playBtn.addEventListener("click", () => { dogT = 0; playing = true; });
  [windDir, windSpd, terrain, targetSel].forEach((el) => el.addEventListener("input", syncLabels));
  window.addEventListener("resize", resize);
  resize();
  syncLabels();
  tick();
}

const trialRoot = document.querySelector<HTMLElement>("[data-trial]");
if (trialRoot) {
  const startBtn = trialRoot.querySelector<HTMLButtonElement>("[data-trial-start]")!;
  const board = trialRoot.querySelector<HTMLElement>("[data-trial-board]")!;
  const result = trialRoot.querySelector<HTMLElement>("[data-trial-result]")!;
  type Plot = { target: boolean; called: boolean | null };
  let plots: Plot[] = [];

  const render = (reveal = false) => {
    board.replaceChildren();
    plots.forEach((plot, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ft-btn";
      btn.textContent = "Plot " + (i + 1) + (plot.called === null ? "" : plot.called ? " · alert" : " · clear");
      if (reveal) btn.textContent += plot.target ? " · target" : " · blank";
      btn.disabled = reveal;
      btn.addEventListener("click", () => {
        plot.called = plot.called === true ? false : true;
        render();
      });
      board.appendChild(btn);
    });
  };

  startBtn.addEventListener("click", () => {
    plots = Array.from({ length: 8 }, (_, i) => ({ target: i < 4, called: null }));
    for (let i = plots.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [plots[i], plots[j]] = [plots[j], plots[i]];
    }
    result.textContent = "Eight plots are laid out. Four hide a target odour and four are blank controls. You do not know which is which. Tap a plot to record an alert, tap again to mark it clear, then score the trial.";
    render();
    trialRoot.querySelector<HTMLButtonElement>("[data-trial-score]")!.hidden = false;
  });

  trialRoot.querySelector<HTMLButtonElement>("[data-trial-score]")?.addEventListener("click", () => {
    if (!plots.length) return;
    let tp = 0, fp = 0, tn = 0, fn = 0;
    plots.forEach((p) => {
      const alert = p.called === true;
      if (p.target && alert) tp++;
      else if (p.target && !alert) fn++;
      else if (!p.target && alert) fp++;
      else tn++;
    });
    const sens = tp + fn ? tp / (tp + fn) : 0;
    const spec = tn + fp ? tn / (tn + fp) : 0;
    result.textContent = `True positives ${tp}, false alerts ${fp}, true blanks ${tn}, missed targets ${fn}. Sensitivity ${(sens * 100).toFixed(0)}% (targets found). Specificity ${(spec * 100).toFixed(0)}% (blanks correctly left). A careful trial keeps the handler blind so expectation cannot create extra alerts.`;
    render(true);
  });
}

import { NODES, RAW, TIERS, type WebNode } from "../data/mantisFoodWeb";

type Kind = "s" | "t" | "p" | "g" | "c" | "d" | "m";
type Stage = "a" | "l" | "b";
type Mode = "all" | "direct" | "adult" | "larval";
interface Edge { from: string; to: string; kind: Kind; stage: Stage }
interface Geom { d: string; head: string }

const SVG_NS = "http://www.w3.org/2000/svg";
const VW = 1600;
const VH = 1000;
const NH = 76;
const PITCH = 165;
const MANTIS = "mantis";
const LARVA = "larva";
const PRODUCERS = new Set(["phyto", "turf", "macro", "cca", "seagrass", "zoox"]);
const ZOOMS = [0.75, 1, 1.25, 1.5, 1.75, 2];
const COL = { sel: "#4C6A73", pred: "#8C5638", prey: "#6B7F4E", faint: "#A2B5A0", ink: "#1F3D2E", muted: "#5A4A3A", line: "#A2B5A0", paper: "#FCFBF7", tint: "#DFE7E6", dimLine: "#DCC8A3", dimInk: "#7F8E7C", dimMuted: "#9FAB9C" };
const MODES: { value: Mode; label: string; note: string }[] = [
  { value: "all", label: "All", note: "Every organism and feeding link." },
  { value: "direct", label: "Mantis links", note: "Only what directly eats, or is eaten by, the adult or the larva." },
  { value: "adult", label: "Adult reef", note: "The rubble-and-reef web around the burrowing adult." },
  { value: "larval", label: "Larval", note: "The open-water chain from phytoplankton to the larva and the fishes above it." },
];

const edges: Edge[] = RAW.map((s) => {
  const [pair = "", kind = "p", stage = "a"] = s.split(":");
  const [from = "", to = ""] = pair.split(">");
  return { from, to, kind: kind as Kind, stage: stage as Stage };
});
const nmap = new Map<string, WebNode>(NODES.map((n) => [n.id, n]));
const rowTop = (r: number) => 40 + r * PITCH;
const grow = (n: WebNode) => (n.id === MANTIS ? 6 : 0);
const nodeTop = (n: WebNode) => rowTop(n.row) - grow(n);
const nodeBot = (n: WebNode) => rowTop(n.row) + NH + grow(n);
const rnd = (v: number) => Math.round(v * 10) / 10;
const isFeed = (e: Edge) => e.kind !== "m" && e.kind !== "d";
const nameOf = (id: string) => nmap.get(id)?.lab ?? id;
const fitSize = (text: string, w: number, base: number, k: number) =>
  Math.floor(Math.min(base, (w - 16) / (text.length * k)) * 2) / 2;

function isArc(a: WebNode, b: WebNode): boolean {
  if (a.row !== b.row) return false;
  const lo = Math.min(a.cx, b.cx);
  const hi = Math.max(a.cx, b.cx);
  return NODES.some((n) => n.row === a.row && n.cx > lo && n.cx < hi);
}

// Spread arrow ends along each box edge so they do not pile up.
interface Port { ei: number; end: string; other: number }
const groups = new Map<string, Port[]>();
const addPort = (key: string, p: Port) => {
  const g = groups.get(key);
  if (g) g.push(p);
  else groups.set(key, [p]);
};
edges.forEach((e, i) => {
  const a = nmap.get(e.from);
  const b = nmap.get(e.to);
  if (!a || !b) return;
  if (a.row === b.row) {
    if (!isArc(a, b)) return;
    addPort(e.from + "|bottom", { ei: i, end: "from", other: b.cx });
    addPort(e.to + "|bottom", { ei: i, end: "to", other: a.cx });
    return;
  }
  addPort(e.from + "|" + (b.row < a.row ? "top" : "bottom"), { ei: i, end: "from", other: b.cx });
  addPort(e.to + "|" + (a.row < b.row ? "top" : "bottom"), { ei: i, end: "to", other: a.cx });
});
const portPos = new Map<string, number>();
groups.forEach((list, key) => {
  const n = nmap.get(key.split("|")[0] ?? "");
  if (!n) return;
  list.sort((p, q) => p.other - q.other);
  const cap = n.id === MANTIS ? 30 : 20;
  const step = Math.min(cap, (n.w - 36) / Math.max(list.length - 1, 1));
  list.forEach((p, k) => portPos.set(p.ei + ":" + p.end, rnd(n.cx + (k - (list.length - 1) / 2) * step)));
});

const geoms: (Geom | null)[] = edges.map((e, i) => {
  const a = nmap.get(e.from);
  const b = nmap.get(e.to);
  if (!a || !b) return null;
  if (a.row === b.row) {
    if (isArc(a, b)) {
      const sx = portPos.get(i + ":from") ?? a.cx;
      const tx = portPos.get(i + ":to") ?? b.cx;
      const yb = nodeBot(a);
      const ty = nodeBot(b);
      const c = yb + 20 + Math.abs(sx - tx) * 0.02;
      const by = ty + 13;
      return { d: `M${sx} ${yb} C${sx} ${rnd(c)} ${tx} ${rnd(c)} ${tx} ${by}`, head: `${tx},${ty} ${tx - 7},${by} ${tx + 7},${by}` };
    }
    const y = rowTop(a.row) + NH / 2;
    const right = a.cx < b.cx;
    const sx = right ? a.cx + a.w / 2 - 4 : a.cx - a.w / 2 + 4;
    const tx = right ? b.cx - b.w / 2 - 1 : b.cx + b.w / 2 + 1;
    const bx = right ? tx - 13 : tx + 13;
    return { d: `M${rnd(sx)} ${y} L${rnd(bx)} ${y}`, head: `${rnd(tx)},${y} ${rnd(bx)},${y - 7} ${rnd(bx)},${y + 7}` };
  }
  const up = b.row < a.row;
  const sx = portPos.get(i + ":from") ?? a.cx;
  const tx = portPos.get(i + ":to") ?? b.cx;
  const sy = up ? nodeTop(a) : nodeBot(a);
  const ty = up ? nodeBot(b) : nodeTop(b);
  const by = up ? ty + 13 : ty - 13;
  const my = (sy + by) / 2;
  return { d: `M${sx} ${sy} C${sx} ${my} ${tx} ${my} ${tx} ${by}`, head: `${tx},${ty} ${tx - 7},${by} ${tx + 7},${by}` };
});

const preyIds = (id: string) => edges.filter((e) => e.to === id && isFeed(e)).map((e) => e.from);
const predIds = (id: string) => edges.filter((e) => e.from === id && isFeed(e)).map((e) => e.to);
const uniqNames = (ids: string[]) => ids.filter((v, i) => ids.indexOf(v) === i).map(nameOf).join(", ");

// Number of feeding links away from the mantis shrimp (for the "link to O. scyllarus" line).
const dist = new Map<string, number>([[MANTIS, 0]]);
{
  const queue = [MANTIS];
  while (queue.length) {
    const cur = queue.shift() as string;
    const d0 = dist.get(cur) ?? 0;
    for (const e of edges) {
      if (e.kind === "d") continue;
      const other = e.from === cur ? e.to : e.to === cur ? e.from : "";
      if (other && !dist.has(other)) {
        dist.set(other, d0 + 1);
        queue.push(other);
      }
    }
  }
}
const mantisPrey = preyIds(MANTIS);
function relation(n: WebNode): string {
  if (n.id === MANTIS) return "This is the focal species";
  if (n.id === LARVA) return "The larval stage of the same species; it settles to become the adult";
  const parts: string[] = [];
  if (mantisPrey.includes(n.id)) parts.push("Prey of the adult");
  if (predIds(MANTIS).includes(n.id)) parts.push("Predator of the adult");
  if (predIds(LARVA).includes(n.id)) parts.push("Predator of the larvae");
  if (preyIds(LARVA).includes(n.id)) parts.push("Prey of the larvae");
  const shared = preyIds(n.id).filter((p) => mantisPrey.includes(p)).map((p) => nameOf(p).toLowerCase());
  if (shared.length) parts.push("Shares prey: " + [...new Set(shared)].join(", "));
  if (!parts.length) {
    const d = dist.get(n.id);
    parts.push(d === undefined ? "Indirect link" : `Indirect, ${d} feeding links away`);
  }
  return parts.join(" · ");
}

function el<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number> = {}): SVGElementTagNameMap[K] {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  return node;
}
function h<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function initMantisFoodWeb(root: HTMLElement): void {
  let mode: Mode = "all";
  let sel = MANTIS;
  let zi = 1;

  root.textContent = "";
  root.classList.add("mfw");

  // Controls
  const bar = h("div", "mfw-bar");
  const modeGroup = h("div", "cluster");
  modeGroup.setAttribute("role", "group");
  modeGroup.setAttribute("aria-label", "Which links to show");
  const modeBtns = MODES.map((m) => {
    const b = h("button", "chip", m.label);
    b.type = "button";
    b.addEventListener("click", () => { mode = m.value; render(); });
    modeGroup.append(b);
    return b;
  });
  const selectWrap = h("label", "mfw-select");
  selectWrap.append(h("span", "mfw-select-label", "Organism"));
  const select = h("select", "select");
  [...NODES].sort((a, b) => a.row - b.row || a.cx - b.cx).forEach((n) => {
    const o = h("option", undefined, n.lab);
    o.value = n.id;
    select.append(o);
  });
  select.addEventListener("change", () => { sel = select.value; render(); });
  selectWrap.append(select);
  const reset = h("button", "chip", "Reset");
  reset.type = "button";
  reset.addEventListener("click", () => { sel = MANTIS; render(); });
  bar.append(modeGroup, selectWrap, reset);

  const zoomBar = h("div", "cluster mfw-zoom");
  const zOut = h("button", "chip", "Zoom −");
  const zFit = h("button", "chip", "Fit");
  const zIn = h("button", "chip", "Zoom +");
  for (const b of [zOut, zFit, zIn]) b.type = "button";
  const zNote = h("span", "mfw-note");
  zNote.setAttribute("aria-live", "polite");
  const setZoom = (next: number) => {
    zi = Math.max(0, Math.min(ZOOMS.length - 1, next));
    render();
  };
  zOut.addEventListener("click", () => setZoom(zi - 1));
  zFit.addEventListener("click", () => setZoom(1));
  zIn.addEventListener("click", () => setZoom(zi + 1));
  zoomBar.append(zOut, zFit, zIn, zNote);

  const modeNote = h("p", "mfw-note");
  const legend = h("p", "mfw-legend");
  legend.innerHTML =
    `<span><i style="background:${COL.sel}"></i>Selected organism</span>` +
    `<span><i style="background:${COL.pred}"></i>Its predators (eat it)</span>` +
    `<span><i style="background:${COL.prey}"></i>Its prey (it eats them)</span>`;

  const scroller = h("div", "mfw-scroll");
  const svg = el("svg", { viewBox: `0 0 ${VW} ${VH}`, preserveAspectRatio: "xMidYMin meet", role: "group", "aria-label": "Peacock mantis shrimp food web. Select an organism to see what it eats and what eats it." });
  svg.classList.add("mfw-svg");
  scroller.append(svg);
  let wheelAcc = 0;
  scroller.addEventListener("wheel", (e) => {
    e.preventDefault();
    let dy = e.deltaY;
    if (e.deltaMode === 1) dy *= 16;
    else if (e.deltaMode === 2) dy *= Math.max(1, scroller.clientHeight);
    wheelAcc += dy;
    if (Math.abs(wheelAcc) < 40) return;
    setZoom(zi + (wheelAcc < 0 ? 1 : -1));
    wheelAcc = 0;
  }, { passive: false });

  const detail = h("div", "mfw-detail");
  detail.setAttribute("aria-live", "polite");

  root.append(bar, zoomBar, modeNote, legend, scroller, detail);

  function render(): void {
    // Which edges and organisms are visible in this mode
    const vis: number[] = [];
    edges.forEach((e, i) => {
      let ok = true;
      if (mode === "direct") ok = e.from === MANTIS || e.to === MANTIS || e.from === LARVA || e.to === LARVA;
      else if (mode === "adult") ok = e.stage !== "l";
      else if (mode === "larval") ok = e.stage !== "a";
      if (ok) vis.push(i);
    });
    const visIds = new Set<string>();
    if (mode === "all") NODES.forEach((n) => visIds.add(n.id));
    else vis.forEach((i) => { visIds.add(edges[i]!.from); visIds.add(edges[i]!.to); });
    if (!visIds.has(sel)) sel = MANTIS;
    select.value = sel;

    const preyOf = new Set<string>();
    const predOf = new Set<string>();
    const linkOf = new Set<string>();
    for (const e of edges) {
      if (e.to === sel) (isFeed(e) ? preyOf : linkOf).add(e.from);
      if (e.from === sel) (isFeed(e) ? predOf : linkOf).add(e.to);
    }

    modeBtns.forEach((b, i) => b.setAttribute("aria-pressed", String(MODES[i]!.value === mode)));
    modeNote.textContent = MODES.find((m) => m.value === mode)!.note + " Arrows point from prey to predator, the way energy flows. Solid line: recorded in a diet study. Dashed: general feeding knowledge. Dotted: dead matter or the larva settling.";
    const zoom = ZOOMS[zi] ?? 1;
    zNote.textContent = zoom === 1 ? "Fit to screen. Scroll, pinch, or use Zoom + / − to zoom. On a phone, turn it sideways for the best view." : `Zoom ${Math.round(zoom * 100)}%. Scroll to zoom, or swipe sideways to pan.`;
    svg.style.width = zoom === 1 ? "100%" : `${Math.round(zoom * 100)}%`;
    svg.style.maxWidth = zoom > 1 ? "none" : "100%";
    svg.style.margin = zoom < 1 ? "0 auto" : "0";

    svg.textContent = "";
    const bg = el("g", { "pointer-events": "none" });
    TIERS.forEach((t, r) => {
      const tx = el("text", { x: 8, y: rowTop(r) - 14, "font-size": 16, "font-weight": 700, fill: COL.muted, "letter-spacing": 0.8 });
      tx.textContent = t.toUpperCase();
      bg.append(tx);
    });
    const hi = el("g", { "pointer-events": "none" });
    const drawEdge = (i: number, into: SVGElement) => {
      const e = edges[i]!;
      const g = geoms[i];
      if (!g) return;
      let role = "none";
      if (isFeed(e)) role = e.to === sel ? "prey" : e.from === sel ? "pred" : "none";
      else if (e.to === sel || e.from === sel) role = "link";
      const color = role === "prey" ? COL.prey : role === "pred" ? COL.pred : role === "link" ? COL.sel : COL.faint;
      const grp = el("g", { opacity: role === "none" ? 0.16 : 1 });
      const path = el("path", { d: g.d, fill: "none", stroke: color, "stroke-width": role === "none" ? 1.6 : 3.6 });
      if (e.kind === "g" || e.kind === "c") path.setAttribute("stroke-dasharray", "7 6");
      else if (e.kind === "d" || e.kind === "m") path.setAttribute("stroke-dasharray", "2 6");
      grp.append(path, el("polygon", { points: g.head, fill: color }));
      into.append(grp);
    };
    vis.forEach((i) => {
      const e = edges[i]!;
      const related = e.from === sel || e.to === sel;
      drawEdge(i, related ? hi : bg);
    });
    // Arrows go underneath the boxes; the boxes are fully opaque so lines are hidden where they cross one.
    svg.append(bg, hi);

    for (const n of NODES) {
      if (!visIds.has(n.id)) continue;
      const isSel = n.id === sel;
      const isPrey = preyOf.has(n.id);
      const isPred = predOf.has(n.id);
      const isLink = linkOf.has(n.id);
      const isMantis = n.id === MANTIS;
      const related = isSel || isPrey || isPred || isLink;
      let stroke = COL.line;
      let sw = 1.2;
      if (isSel) { stroke = COL.sel; sw = 4; }
      else if (isPrey) { stroke = COL.prey; sw = 3.5; }
      else if (isPred) { stroke = COL.pred; sw = 3.5; }
      else if (isLink || isMantis || n.id === LARVA) { stroke = COL.sel; sw = isMantis ? 3 : 2.2; }
      const x = n.cx - n.w / 2;
      const y = nodeTop(n);
      const hh = nodeBot(n) - y;
      const dim = !(related || isMantis);
      const g = el("g", { role: "button", tabindex: 0, "aria-pressed": String(isSel), "aria-label": `${n.lab}, ${n.sci}` });
      g.style.cursor = "pointer";
      g.addEventListener("click", () => { sel = n.id; render(); });
      g.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); sel = n.id; render(); (svg.querySelector(`[data-id="${n.id}"]`) as SVGElement | null)?.focus(); }
      });
      g.setAttribute("data-id", n.id);
      g.append(el("rect", { x, y, width: n.w, height: hh, rx: 10, fill: isSel || isMantis ? COL.tint : COL.paper, "fill-opacity": 1, stroke: dim ? COL.dimLine : stroke, "stroke-width": sw }));
      const name = el("text", { x: n.cx, y: y + (isMantis ? 39 : 33), "text-anchor": "middle", "font-size": fitSize(n.lab, n.w, isMantis ? 22 : 18, 0.6), "font-weight": 700, fill: dim ? COL.dimInk : COL.ink, "pointer-events": "none" });
      name.textContent = n.lab;
      const sci = el("text", { x: n.cx, y: y + hh - (isMantis ? 20 : 18), "text-anchor": "middle", "font-size": fitSize(n.sl, n.w, isMantis ? 14.5 : 13.5, 0.55), "font-style": "italic", fill: dim ? COL.dimMuted : COL.muted, "pointer-events": "none" });
      sci.textContent = n.sl;
      g.append(name, sci);
      svg.append(g);
    }

    // Detail readout
    const n = nmap.get(sel)!;
    const eats = uniqNames(preyIds(sel));
    const eatenBy = uniqNames(predIds(sel));
    detail.textContent = "";
    detail.append(h("h3", undefined, n.lab));
    const dl = h("dl", "mfw-dl");
    const rows: [string, string][] = [
      ["Scientific name", n.sci],
      ["Trophic tier", TIERS[n.row] ?? ""],
      ["Role", `${n.guild}. ${n.role}`],
      ["Eats", eats || (PRODUCERS.has(sel) ? "Makes its own food by photosynthesis" : "No prey link drawn")],
      ["Eaten by", eatenBy || "No predator link drawn"],
      ["Link to O. scyllarus", relation(n)],
    ];
    for (const [k, v] of rows) dl.append(h("dt", undefined, k), h("dd", undefined, v));
    detail.append(dl);
  }

  render();
}

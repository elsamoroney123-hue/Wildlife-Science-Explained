/**
 * 3D, turnable versions of the Biology diagrams (Elsa, Dec 2026).
 *
 * The 3D models are built in the browser from the same original SVG drawings, so every named part, colour and
 * label matches the 2D art. Flat shapes are "inflated" into rounded solids, strokes become tubes, circles become
 * balls, and the depth settings in ./bio-3d-config.ts put paired parts (legs, wings, ribs, lungs...) on both sides
 * of the body. The SVG stays in the page (hidden) and remains the source of truth: selecting a part, the egg
 * stages and the breathing animation all change the SVG, and the 3D copy follows those changes.
 *
 * Turning: drag with a mouse, or swipe sideways with a finger. Arrow keys turn it too. A short tap or click selects
 * a part as before. The canvas uses touch-action: none so a pinch stays on the diagram instead of zooming the page.
 *
 * Zooming (Dec 2026): pinch with two fingers, press the Zoom in / Zoom out buttons, press + / - on the keyboard,
 * pinch on a trackpad, or scroll the mouse wheel while the pointer is over the diagram. Wheel zoom stays on the
 * diagram viewport so the page does not scroll; moving the pointer off the diagram restores normal page scrolling.
 * Zoom runs from ZOOM_MIN to ZOOM_MAX and "Reset view" puts the zoom back to 1 as well as the angle. When zoomed in,
 * two fingers (or Shift + drag with a mouse) slide the view around.
 */
import {
  AmbientLight, BackSide, BufferAttribute, BufferGeometry, CanvasTexture, CatmullRomCurve3, Color, DirectionalLight,
  ExtrudeGeometry, Group, HemisphereLight, LineBasicMaterial, LineLoop, Matrix4, Mesh, MeshBasicMaterial,
  MeshLambertMaterial, Object3D, PerspectiveCamera, Raycaster, Euler, Scene, Shape, ShapeUtils, SphereGeometry, Sprite,
  SpriteMaterial, SRGBColorSpace, TubeGeometry, Vector2, Vector3, WebGLRenderer, Box3,
} from "three";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import SkeletonArt from "./art/SkeletonArt";
import { configs, decalClasses, skeletonCfg, type DiagramCfg, type PartCfg } from "./bio-3d-config";

type Kind = "fill" | "stroke" | "ball" | "decal-fill" | "decal-stroke";
interface Unit {
  el: Element;
  part: SVGGElement | null;
  kind: Kind;
  mesh: Mesh;
  mat: MeshLambertMaterial;
  hull?: Mesh;
  hullMat?: MeshBasicMaterial;
  edge?: LineLoop;
  dyn?: "sac";
  alpha: number;
}
interface Label { el: SVGTextElement; sprite: Sprite; mat: SpriteMaterial }
type XYZ = [number, number, number];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const BONE_FALLBACK = "#f7f0e0";

function parseColor(s: string): { c: Color; a: number } | null {
  if (!s || s === "none") return null;
  if (s.startsWith("url")) return { c: new Color().setStyle(BONE_FALLBACK, SRGBColorSpace), a: 1 };
  const m = s.match(/rgba?\(([^)]+)\)/);
  if (m) {
    const p = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    return { c: new Color().setRGB(p[0] / 255, p[1] / 255, p[2] / 255, SRGBColorSpace), a: p.length > 3 ? p[3] : 1 };
  }
  try {
    return { c: new Color().setStyle(s, SRGBColorSpace), a: 1 };
  } catch {
    return null;
  }
}
const num = (s: string, d = 1) => {
  const v = parseFloat(s);
  return Number.isNaN(v) ? d : v;
};

/** signature of a drawing element, used to recognise the faint skeleton's bones in the organ diagrams */
function sig(el: Element) {
  const a = ["d", "x", "y", "width", "height", "cx", "cy", "r", "rx", "ry", "points", "x1", "y1", "x2", "y2", "transform"];
  return el.tagName + "|" + a.map((k) => el.getAttribute(k) ?? "").join("|");
}
let faintMap: Map<string, string> | null = null;
function getFaintMap() {
  if (faintMap) return faintMap;
  faintMap = new Map();
  const doc = new DOMParser().parseFromString(SkeletonArt.replaceAll("__P__", "x"), "image/svg+xml");
  doc.querySelectorAll("[data-part] *").forEach((el) => {
    const p = el.closest("[data-part]")?.getAttribute("data-part");
    if (p) faintMap!.set(sig(el), p);
  });
  return faintMap;
}

/** the element's transform up to (not including) the svg, as a 2D matrix */
function ctm(el: Element, svg: Element, includeSelf: boolean): DOMMatrix {
  let m = new DOMMatrix();
  let n: Element | null = includeSelf ? el : el.parentElement;
  while (n && n !== svg) {
    const tl = (n as SVGGraphicsElement).transform?.baseVal;
    const t = tl && tl.numberOfItems ? tl.consolidate() : null;
    if (t) m = DOMMatrix.fromMatrix(t.matrix).multiply(m);
    n = n.parentElement;
  }
  return m;
}

function shapeStats(pts: Vector2[]) {
  const A = Math.abs(ShapeUtils.area(pts));
  let P = 0;
  for (let i = 0; i < pts.length; i++) P += pts[i].distanceTo(pts[(i + 1) % pts.length]);
  return { A, P, inr: A / Math.max(P, 1e-6) };
}
const autoT = (inr: number) => Math.min(200, Math.max(2, 2.2 * inr));

/** a flat shape "inflated" into a rounded solid of thickness T, centred on z = 0 (still in drawing coordinates) */
function extrude(shape: Shape, T: number): BufferGeometry {
  const { inr, P } = shapeStats(shape.getPoints(6));
  const curveSegments = Math.min(64, Math.max(6, Math.round(P / 14)));
  const bt = Math.max(0.05, Math.min(T * 0.42, inr * 1.3));
  const bs = Math.max(0.02, Math.min(inr * 0.6, bt * 1.2));
  const depth = Math.max(0.02, T - 2 * bt);
  const g = new ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: bt, bevelSize: bs, bevelOffset: -bs, bevelSegments: T > 8 ? 3 : 2, curveSegments });
  g.translate(0, 0, -depth / 2);
  return g;
}

/** move geometry from drawing space into 3D (y up), fix the winding after mirroring, and smooth the normals */
function place(g: BufferGeometry, f: (x: number, y: number, z: number) => XYZ, flip: boolean): BufferGeometry {
  const src = g.index ? g.toNonIndexed() : g;
  const p = src.getAttribute("position") as BufferAttribute;
  const arr = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const v = f(p.getX(i), p.getY(i), p.getZ(i));
    arr[i * 3] = v[0];
    arr[i * 3 + 1] = v[1];
    arr[i * 3 + 2] = v[2];
  }
  if (flip) {
    for (let i = 0; i < p.count; i += 3) {
      for (let k = 0; k < 3; k++) {
        const t = arr[(i + 1) * 3 + k];
        arr[(i + 1) * 3 + k] = arr[(i + 2) * 3 + k];
        arr[(i + 2) * 3 + k] = t;
      }
    }
  }
  const out = new BufferGeometry();
  out.setAttribute("position", new BufferAttribute(arr, 3));
  const m = mergeVertices(out, 1e-3);
  m.computeVertexNormals();
  g.dispose();
  return m;
}

function hullMaterial(w: number) {
  const m = new MeshBasicMaterial({ side: BackSide });
  const ws = w.toFixed(2);
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n  transformed += normalize(normal) * " + ws + ";");
  };
  m.customProgramCacheKey = () => "bio-hull-" + ws;
  return m;
}

/** keep only the parts of a line that lie inside a circle (the feather's magnifying lens) */
function clipRuns(pts: Vector2[], c: { x: number; y: number; r: number } | null): Vector2[][] {
  if (!c) return [pts];
  const runs: Vector2[][] = [];
  let cur: Vector2[] = [];
  const inside = (p: Vector2) => (p.x - c.x) ** 2 + (p.y - c.y) ** 2 <= c.r * c.r;
  for (let i = 0; i < pts.length; i++) {
    if (inside(pts[i])) cur.push(pts[i]);
    else if (cur.length) {
      runs.push(cur);
      cur = [];
    }
  }
  if (cur.length) runs.push(cur);
  return runs.filter((r) => r.length > 1);
}
function densify(pts: Vector2[], step: number) {
  const out: Vector2[] = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    if (!out.length || out[out.length - 1].distanceTo(a) > 0.01) out.push(a.clone());
    const b = pts[i + 1];
    if (!b) break;
    const n = Math.floor(a.distanceTo(b) / step);
    for (let k = 1; k < n; k++) out.push(a.clone().lerp(b, k / n));
  }
  return out;
}

export function init3d(fig: HTMLElement): boolean {
  if (fig.dataset.bio3d) return true;
  const t0 = performance.now();
  const kindKey = fig.dataset.bioDiagram || "";
  const dcfg: DiagramCfg | undefined = configs[kindKey];
  const svg = fig.querySelector<SVGSVGElement>(".bio-svg");
  const art = fig.querySelector<HTMLElement>(".bio-diagram-art");
  if (!dcfg || !svg || !art) return false;

  let renderer: WebGLRenderer;
  const canvas = document.createElement("canvas");
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  } catch {
    return false; // no WebGL: the flat drawing stays as it is
  }
  fig.dataset.bio3d = "1";
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new Scene();
  const vb = svg.viewBox.baseVal;
  const cx = vb.x + vb.width / 2;
  const cy = -(vb.y + vb.height / 2);
  const fov = 12;
  const dist = vb.height / 2 / Math.tan((fov * Math.PI) / 360);
  const camera = new PerspectiveCamera(fov, vb.width / vb.height, Math.max(1, dist - 1500), dist + 1500);
  camera.position.set(cx, cy, dist);
  camera.lookAt(cx, cy, 0);
  scene.add(new HemisphereLight(0xfffbf2, 0xcdbf9e, 1.35));
  scene.add(new AmbientLight(0xffffff, 0.55));
  const sun = new DirectionalLight(0xffffff, 1.5);
  sun.position.set(cx - 420, cy + 620, 900);
  sun.target.position.set(cx, cy, 0);
  scene.add(sun, sun.target);
  const back = new DirectionalLight(0xfff4e6, 0.6);
  back.position.set(cx + 500, cy + 200, -900);
  back.target.position.set(cx, cy, 0);
  scene.add(back, back.target);

  const rot = new Group();
  const model = new Group();
  rot.add(model);
  scene.add(rot);

  // ---- read the drawing ----
  const live = Array.from(svg.querySelectorAll("*"));
  live.forEach((e, i) => e.setAttribute("data-i3d", String(i)));
  const parsed = new SVGLoader().parse(new XMLSerializer().serializeToString(svg).replace(/ filter="[^"]*"/g, ""));
  const skip = (el: Element) =>
    !!el.closest("defs, clipPath, title, text, .wash, .egg, .egg-track, .flow, .parcel") || el.classList.contains("hit");
  const faint = getFaintMap();

  interface Item {
    el: Element;
    part: SVGGElement | null;
    key: string;
    pc: PartCfg;
    order: number;
    kind: Kind;
    shapes?: Shape[];
    lines?: Vector2[][];
    closed?: boolean[];
    ball?: { m: DOMMatrix; cx: number; cy: number; rx: number; ry: number };
    sw: number;
    clip: { x: number; y: number; r: number } | null;
  }
  const items: Item[] = [];
  const boxes = new Map<string, { x0: number; y0: number; x1: number; y1: number }>();
  const partT = new Map<string, number>();
  const orderIn = new Map<string, number>();

  const cfgFor = (el: Element) => {
    const inSkel = !!el.closest(".skel");
    const set = inSkel && !dcfg.skeletal ? skeletonCfg : dcfg;
    const partEl = el.closest<SVGGElement>("[data-part]");
    const pid = partEl?.dataset.part ?? (inSkel ? faint.get(sig(el)) : undefined);
    let pc: PartCfg = { ...(pid ? set.parts[pid] : undefined) };
    for (const c of Array.from(el.classList)) if (set.classes?.[c]) pc = { ...pc, ...set.classes[c] };
    if (!inSkel) for (const c of Array.from(el.classList)) if (dcfg.classes?.[c]) pc = { ...pc, ...dcfg.classes[c] };
    const key = pid ? (inSkel ? "S:" : "") + pid : "el:" + el.getAttribute("data-i3d");
    return { part: partEl, pc, key };
  };
  const grow = (key: string, x: number, y: number) => {
    const b = boxes.get(key) ?? { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
    b.x0 = Math.min(b.x0, x); b.y0 = Math.min(b.y0, y); b.x1 = Math.max(b.x1, x); b.y1 = Math.max(b.y1, y);
    boxes.set(key, b);
  };
  const clipOf = (el: Element) => {
    const g = el.closest("[clip-path]");
    const id = g?.getAttribute("clip-path")?.match(/#([^)]+)/)?.[1];
    const c = id ? svg.querySelector("#" + CSS.escape(id) + " circle") : null;
    return c ? { x: num(c.getAttribute("cx") || "0", 0), y: num(c.getAttribute("cy") || "0", 0), r: num(c.getAttribute("r") || "0", 0) } : null;
  };
  const nextOrder = (key: string) => {
    const n = orderIn.get(key) ?? 0;
    orderIn.set(key, n + 1);
    return n;
  };

  for (const p of parsed.paths) {
    const node = p.userData?.node as Element | undefined;
    const el = node ? live[Number(node.getAttribute("data-i3d"))] : undefined;
    if (!el || skip(el)) continue;
    const isRound = el.tagName === "circle" || el.tagName === "ellipse";
    const { part, pc, key } = cfgFor(el);
    const decal = decalClasses.some((c) => el.classList.contains(c));
    const cs = getComputedStyle(el);
    const hasFill = !!parseColor(cs.fill) && num(cs.fillOpacity) > 0;
    const sw = num(cs.strokeWidth, 1);
    const hasStroke = !!parseColor(cs.stroke) && (parseColor(cs.stroke)?.a ?? 0) > 0 && sw > 0;
    const base = { el, part, key, pc, order: nextOrder(key), sw, clip: clipOf(el) };
    if (isRound && !decal && pc.sphere !== false && hasFill) {
      const r = el as SVGCircleElement & SVGEllipseElement;
      const isC = el.tagName === "circle";
      const rx = isC ? r.r.baseVal.value : r.rx.baseVal.value;
      const ry = isC ? r.r.baseVal.value : r.ry.baseVal.value;
      const ball = { m: ctm(el, svg, true), cx: r.cx.baseVal.value, cy: r.cy.baseVal.value, rx, ry };
      items.push({ ...base, kind: "ball", ball });
      const q = ball.m.transformPoint(new DOMPoint(ball.cx, ball.cy));
      grow(key, q.x - rx, q.y - ry);
      grow(key, q.x + rx, q.y + ry);
      if (!partT.has(key)) partT.set(key, pc.t ?? 2 * Math.min(rx, ry));
      continue;
    }
    if (hasFill) {
      const shapes = p.toShapes();
      if (!shapes.length) continue;
      items.push({ ...base, kind: decal ? "decal-fill" : "fill", shapes });
      for (const s of shapes) {
        const pts = s.getPoints(6);
        pts.forEach((v) => grow(key, v.x, v.y));
        if (!decal) {
          const T = pc.t ?? autoT(shapeStats(pts).inr);
          if (T > (partT.get(key) ?? 0)) partT.set(key, T);
        }
      }
    } else if (hasStroke) {
      const lines: Vector2[][] = [];
      const closed: boolean[] = [];
      for (const sp of p.subPaths) {
        const pts = sp.getPoints(10) as Vector2[];
        if (pts.length < 2) continue;
        lines.push(pts);
        closed.push(!!sp.autoClose);
        pts.forEach((v) => grow(key, v.x, v.y));
      }
      if (lines.length) items.push({ ...base, kind: decal ? "decal-stroke" : "stroke", lines, closed });
    }
  }

  // ---- build the solids ----
  const units: Unit[] = [];
  const bend = dcfg.bend ?? (() => 0);
  const mkDepth = (it: Item) => {
    const b = boxes.get(it.key)!;
    const uv = (x: number, y: number) => [(x - b.x0) / Math.max(1e-6, b.x1 - b.x0), (y - b.y0) / Math.max(1e-6, b.y1 - b.y0)];
    const pc = it.pc;
    const off = (x: number, y: number) => {
      if (pc.pair === undefined) return 0;
      if (typeof pc.pair === "number") return pc.pair;
      const [u, v] = uv(x, y);
      return pc.pair(x, y, u, v);
    };
    const sc = (x: number, y: number) => {
      if (!pc.taper) return 1;
      const [u, v] = uv(x, y);
      return pc.taper[0] + (pc.taper[1] - pc.taper[0]) * clamp01(pc.taper[2] === "u" ? u : v);
    };
    const zc = (pc.z ?? 0) + it.order * (pc.stack ?? 0);
    const sides = pc.pair !== undefined ? [1, -1] : [1];
    const f = (side: number, shift: number) => (x: number, y: number, z: number): XYZ => [
      x,
      -y,
      side * (zc + off(x, y) + (z + shift) * sc(x, y)) + bend(x, y),
    ];
    return { sides, f, paired: pc.pair !== undefined };
  };

  const addUnit = (it: Item, geo: BufferGeometry, kind: Kind, side: number, outlineW: number, edgePts?: Vector3[]) => {
    geo.computeBoundingBox();
    const c = new Vector3();
    geo.boundingBox!.getCenter(c);
    geo.translate(-c.x, -c.y, -c.z);
    const mat = new MeshLambertMaterial({ color: 0xffffff });
    const mesh = new Mesh(geo, mat);
    mesh.position.copy(c);
    model.add(mesh);
    const u: Unit = { el: it.el, part: it.part, kind, mesh, mat, alpha: it.pc.alpha ?? 1 };
    if (outlineW > 0) {
      u.hullMat = hullMaterial(outlineW);
      u.hull = new Mesh(geo, u.hullMat);
      mesh.add(u.hull);
    }
    if (edgePts && edgePts.length > 2) {
      const lg = new BufferGeometry().setFromPoints(edgePts.map((p) => p.clone().sub(c)));
      u.edge = new LineLoop(lg, new LineBasicMaterial({ color: 0x8a7a55, transparent: true }));
      mesh.add(u.edge);
    }
    if (it.el.classList.contains("airsac")) u.dyn = "sac";
    mesh.userData.unit = u;
    void side;
    units.push(u);
  };

  for (const it of items) {
    const { sides, f } = mkDepth(it);
    const halfT = (partT.get(it.key) ?? 8) / 2;
    const outlineW = it.kind === "fill" || it.kind === "ball" ? Math.max(0.55, it.sw * 0.6) : 0;
    if (it.kind === "fill" && it.shapes) {
      for (const s of it.shapes) {
        const T = it.pc.t ?? autoT(shapeStats(s.getPoints(6)).inr);
        for (const side of sides) {
          const fn = f(side, 0);
          const edge = s.getPoints(8).map((v) => new Vector3(...fn(v.x, v.y, 0)));
          addUnit(it, place(extrude(s, T), fn, side > 0), "fill", side, outlineW, edge);
        }
      }
    } else if (it.kind === "decal-fill" && it.shapes) {
      for (const s of it.shapes) {
        const copies = sides.length === 2 ? sides.map((sd) => [sd, halfT + 0.3]) : [[1, halfT + 0.3], [1, -halfT - 0.3]];
        for (const [side, shift] of copies) addUnit(it, place(extrude(s, 0.6), f(side, shift), side > 0), "decal-fill", side, 0);
      }
    } else if (it.kind === "ball" && it.ball) {
      const b = it.ball;
      const rz = Math.min(b.rx, b.ry) * (it.pc.rz ?? 1);
      for (const side of sides) {
        const g = new SphereGeometry(1, 20, 14);
        g.scale(b.rx, b.ry, rz);
        g.translate(b.cx, b.cy, 0);
        const m = b.m;
        g.applyMatrix4(new Matrix4().set(m.a, m.c, 0, m.e, m.b, m.d, 0, m.f, 0, 0, 1, 0, 0, 0, 0, 1));
        addUnit(it, place(g, f(side, 0), side > 0), "ball", side, outlineW);
      }
    } else if ((it.kind === "stroke" || it.kind === "decal-stroke") && it.lines) {
      const r = Math.max(0.35, it.sw / 2);
      const decal = it.kind === "decal-stroke";
      const copies: [number, number][] = decal ? (sides.length === 2 ? sides.map((sd) => [sd, halfT + r * 0.6] as [number, number]) : [[1, halfT + r * 0.6], [1, -halfT - r * 0.6]]) : sides.map((sd) => [sd, 0] as [number, number]);
      it.lines.forEach((pts0, li) => {
        const closed = !!it.closed?.[li];
        const pts1 = closed ? [...pts0, pts0[0]] : pts0;
        for (const run of clipRuns(densify(pts1, 6), it.clip)) {
          let s = 0;
          const wob = it.pc.wobble ?? 0;
          const p3 = run.map((v, i) => {
            if (i) s += v.distanceTo(run[i - 1]);
            return new Vector3(v.x, v.y, wob ? wob * Math.sin(s / 22) : 0);
          });
          if (p3.length < 2) continue;
          let len = 0;
          for (let i = 1; i < p3.length; i++) len += p3[i].distanceTo(p3[i - 1]);
          if (len < 0.5) continue;
          for (const [side, shift] of copies) {
            const curve = new CatmullRomCurve3(p3, false, "centripetal");
            const segs = Math.min(240, Math.max(4, Math.round(len / 3)));
            const tube = new TubeGeometry(curve, segs, r, 7, false);
            addUnit(it, place(tube, f(side, shift), side > 0), it.kind, side, 0);
            if (!decal && r > 1.1) {
              for (const end of [p3[0], p3[p3.length - 1]]) {
                const cap = new SphereGeometry(r, 10, 8);
                cap.translate(end.x, end.y, end.z);
                addUnit(it, place(cap, f(side, shift), side > 0), it.kind, side, 0);
              }
            }
          }
        }
      });
    }
  }

  // ---- labels (feather diagram) ----
  const labels: Label[] = [];
  svg.querySelectorAll<SVGTextElement>("text").forEach((t) => {
    const txt = (t.textContent || "").trim();
    if (!txt) return;
    const cs = getComputedStyle(t);
    const size = num(cs.fontSize, 13);
    const k = 4;
    const cv = document.createElement("canvas");
    const ctx = cv.getContext("2d")!;
    const font = cs.fontWeight + " " + size * k + "px " + cs.fontFamily;
    ctx.font = font;
    const w = Math.ceil(ctx.measureText(txt).width) + 8;
    cv.width = w;
    cv.height = Math.ceil(size * k * 1.4);
    ctx.font = font;
    ctx.fillStyle = cs.fill.startsWith("rgb") ? cs.fill : "#6f5f3f";
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";
    ctx.fillText(txt, w / 2, cv.height / 2);
    const tex = new CanvasTexture(cv);
    tex.colorSpace = SRGBColorSpace;
    const mat = new SpriteMaterial({ map: tex, depthTest: false, transparent: true });
    const sp = new Sprite(mat);
    const x = num(t.getAttribute("x") || "0", 0);
    const y = num(t.getAttribute("y") || "0", 0);
    const anchor = cs.textAnchor;
    const ww = w / k;
    sp.scale.set(ww, cv.height / k, 1);
    sp.position.set(anchor === "middle" ? x : anchor === "end" ? x - ww / 2 : x + ww / 2, -(y - size * 0.35), 6 + bend(x, y));
    sp.renderOrder = 20;
    model.add(sp);
    labels.push({ el: t, sprite: sp, mat });
  });

  // ---- moving things: the egg and the two air parcels ----
  const eggG = svg.querySelector<SVGGElement>(".egg");
  const egg = eggG ? new Group() : null;
  const eggUnits: { el: Element; mesh: Mesh; mat: MeshLambertMaterial }[] = [];
  if (eggG && egg) {
    eggG.querySelectorAll<SVGEllipseElement>("ellipse").forEach((e) => {
      if (e.classList.contains("egg-mem")) return;
      const g = new SphereGeometry(1, 20, 14);
      const rx = e.rx.baseVal.value, ry = e.ry.baseVal.value;
      g.scale(rx, ry, Math.min(rx, ry));
      const m = ctm(e, eggG, true);
      g.applyMatrix4(new Matrix4().set(m.a, m.c, 0, m.e + e.cx.baseVal.value, m.b, m.d, 0, m.f + e.cy.baseVal.value, 0, 0, 1, 0, 0, 0, 0, 1));
      g.rotateX(Math.PI);
      const mat = new MeshLambertMaterial({ color: 0xffffff, depthTest: false, transparent: true });
      const mesh = new Mesh(g, mat);
      mesh.renderOrder = 10;
      egg.add(mesh);
      eggUnits.push({ el: e, mesh, mat });
    });
    model.add(egg);
  }
  const parcels = Array.from(svg.querySelectorAll<SVGCircleElement>(".parcel")).map((c) => {
    const mat = new MeshLambertMaterial({ color: 0xffffff, depthTest: false, transparent: true });
    const mesh = new Mesh(new SphereGeometry(c.r.baseVal.value, 18, 12), mat);
    mesh.renderOrder = 12;
    model.add(mesh);
    return { el: c, mesh, mat };
  });

  // centre of turning = middle of the model
  const box = new Box3();
  units.forEach((u) => box.expandByObject(u.mesh));
  const ctr = new Vector3();
  box.getCenter(ctr);
  rot.position.set(ctr.x, ctr.y, 0);
  model.position.set(-ctr.x, -ctr.y, 0);

  // ---- zoom out only as far as needed so the turned model stays in the frame (the front view matches the drawing) ----
  const samples: Vector3[] = [];
  units.forEach((u) => {
    const p = u.mesh.geometry.getAttribute("position") as BufferAttribute;
    const step = Math.max(1, Math.floor(p.count / 40));
    for (let i = 0; i < p.count; i += step) samples.push(new Vector3(p.getX(i), p.getY(i), p.getZ(i)).add(u.mesh.position).sub(ctr));
  });
  labels.forEach((l) => {
    const p = l.sprite.position, w = l.sprite.scale.x / 2, h = l.sprite.scale.y / 2;
    for (const [dx, dy] of [[-w, -h], [w, h], [-w, h], [w, -h]]) samples.push(new Vector3(p.x + dx, p.y + dy, p.z).sub(ctr));
  });
  const tanY = Math.tan((fov * Math.PI) / 360);
  const fitDist = (y: number, p: number) => {
    const m = new Matrix4().makeRotationFromEuler(new Euler(p, y, 0, "XYZ"));
    const tanX = tanY * camera.aspect;
    const ox = ctr.x - cx, oy = ctr.y - cy;
    let need = 0;
    const v = new Vector3();
    for (const s of samples) {
      v.copy(s).applyMatrix4(m);
      need = Math.max(need, v.z + Math.abs(v.x + ox) / tanX, v.z + Math.abs(v.y + oy) / tanY);
    }
    return need;
  };
  let restNeed = 0;

  // ---- keep the 3D copy in step with the SVG (selection, female/male, breathing, egg) ----
  let hovered: SVGGElement | null = null;
  const styleCache = new Map<Element, { d: boolean; o: number }>();
  const effective = (el: Element) => {
    let shown = true, op = 1;
    let n: Element | null = el;
    while (n && n !== svg) {
      let c = styleCache.get(n);
      if (!c) {
        const cs = getComputedStyle(n);
        c = { d: cs.display !== "none", o: num(cs.opacity, 1) };
        styleCache.set(n, c);
      }
      if (!c.d) shown = false;
      op *= c.o;
      n = n.parentElement;
    }
    return { shown, op };
  };
  const PINK = new Color(0xe87896);
  const HOVER = new Color(0xffd6e0);
  const BLACK = new Color(0x000000);
  const refreshUnit = (u: Unit) => {
    const cs = getComputedStyle(u.el);
    const { shown, op } = effective(u.el);
    const strokeKind = u.kind === "stroke" || u.kind === "decal-stroke";
    const col = parseColor(strokeKind ? cs.stroke : cs.fill);
    const a = col ? col.a * num(strokeKind ? cs.strokeOpacity : cs.fillOpacity) * op * u.alpha : 0;
    const vis = shown && !!col && a > 0.02;
    u.mesh.visible = vis;
    if (!vis || !col) return;
    u.mat.color.copy(col.c);
    const tr = a < 0.97;
    if (u.mat.transparent !== tr) {
      u.mat.transparent = tr;
      u.mat.depthWrite = !tr;
      u.mat.needsUpdate = true;
    }
    u.mat.opacity = a;
    const on = !!u.part?.classList.contains("is-on");
    u.mat.emissive.copy(on ? PINK : hovered && u.part === hovered ? HOVER : BLACK);
    u.mat.emissiveIntensity = on ? 0.22 : 0.14;
    if (u.hull && u.hullMat) {
      const sc = parseColor(cs.stroke);
      u.hull.visible = !tr && !!sc && sc.a > 0;
      if (sc) u.hullMat.color.copy(sc.c);
    }
    if (u.edge) {
      const sc = parseColor(cs.stroke);
      u.edge.visible = tr && !!sc;
      if (sc) (u.edge.material as LineBasicMaterial).color.copy(sc.c);
      (u.edge.material as LineBasicMaterial).opacity = Math.min(1, op * 1.2);
    }
    if (u.dyn === "sac") {
      const m = cs.transform.match(/matrix\(([^,]+)/);
      u.mesh.scale.setScalar(m ? num(m[1], 1) : 1);
    }
  };
  const refreshMoving = () => {
    styleCache.clear();
    if (eggG && egg) {
      const t = ctm(eggG, svg, true);
      egg.position.set(t.e, -t.f, 14 + bend(t.e, t.f));
      const eo = num(getComputedStyle(eggG).opacity, 0) * effective(eggG.parentElement || eggG).op;
      const shown = effective(eggG).shown;
      eggUnits.forEach((e) => {
        const cs = getComputedStyle(e.el);
        const c = parseColor(cs.fill);
        const a = c ? c.a * num(cs.fillOpacity) * num(cs.opacity) * eo : 0;
        e.mesh.visible = shown && !!c && a > 0.02;
        if (c) e.mat.color.copy(c.c);
        e.mat.opacity = a;
      });
    }
    parcels.forEach((p) => {
      const cs = getComputedStyle(p.el);
      const c = parseColor(cs.fill);
      const a = num(cs.opacity, 0);
      p.mesh.visible = !!c && a > 0.02;
      if (c) p.mat.color.copy(c.c);
      p.mat.opacity = a;
      p.mesh.position.set(p.el.cx.baseVal.value, -p.el.cy.baseVal.value, 4);
    });
    units.forEach((u) => u.dyn && refreshUnit(u));
  };
  const refreshAll = () => {
    styleCache.clear();
    units.forEach(refreshUnit);
    labels.forEach((l) => (l.sprite.visible = effective(l.el).shown));
    refreshMoving();
  };

  // ---- canvas, size and drawing ----
  canvas.className = "bio-3d-canvas";
  canvas.tabIndex = 0;
  canvas.setAttribute("role", "img");
  const title = fig.querySelector("h3")?.textContent || "diagram";
  canvas.setAttribute("aria-label", "3D model: " + title + ". Drag or swipe sideways to turn it all the way round, or use the arrow keys. Scroll, pinch, or press plus and minus, to zoom. Press R to reset.");
  art.insertBefore(canvas, art.firstChild);
  const resize = () => {
    const w = art.clientWidth, h = svg.getBoundingClientRect().height || art.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    restNeed = Math.max(fitDist(0, 0), dist);
    requestRender();
  };

  let yaw = 0, pitch = 0, vel = 0;
  const ZOOM_MIN = 0.6, ZOOM_MAX = 4, ZOOM_STEP = 1.4;
  let zoom = 1, panX = 0, panY = 0;
  const clampZoom = (z: number) => Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, z));
  const zoomInBtn = fig.querySelector<HTMLButtonElement>("[data-3d-zoom-in]");
  const zoomOutBtn = fig.querySelector<HTMLButtonElement>("[data-3d-zoom-out]");
  const zoomHint = fig.querySelector<HTMLElement>(".bio-3d-hint-zoomed");
  // anim values: [yaw, pitch, zoom, panX, panY]
  let anim: { from: number[]; to: number[]; t0: number; ms: number } | null = null;
  let liveUntil = 0;
  let lastFull = 0;
  let raf = 0;
  function frame(now: number) {
    raf = 0;
    let more = false;
    if (anim) {
      const k = Math.min(1, (now - anim.t0) / anim.ms);
      const e = 1 - Math.pow(1 - k, 3);
      const at = (i: number) => anim!.from[i] + (anim!.to[i] - anim!.from[i]) * e;
      yaw = at(0);
      pitch = at(1);
      zoom = at(2);
      panX = at(3);
      panY = at(4);
      if (k >= 1) anim = null;
      else more = true;
    } else if (Math.abs(vel) > 0.0004 && !drag) {
      yaw += vel;
      vel *= 0.86;
      more = true;
    }
    if (now < liveUntil) {
      if (now - lastFull > 110) {
        refreshAll();
        lastFull = now;
      } else refreshMoving();
      more = true;
    }
    rot.rotation.set(pitch, yaw, 0, "XYZ");
    const need = fitDist(yaw, pitch);
    zoom = clampZoom(zoom);
    // when zoomed in the view can slide about, but never off the model; zoomed out it stays centred
    const halfH = dist * tanY, lim = Math.max(0, 1 - 1 / zoom);
    panX = Math.max(-halfH * camera.aspect * lim, Math.min(halfH * camera.aspect * lim, panX));
    panY = Math.max(-halfH * lim, Math.min(halfH * lim, panY));
    camera.position.set(cx + panX, cy + panY, dist * Math.max(1, need / Math.max(1, restNeed)));
    if (camera.zoom !== zoom) {
      camera.zoom = zoom;
      camera.updateProjectionMatrix();
    }
    renderer.render(scene, camera);
    const zTarget = anim ? anim.to[2] : zoom;
    if (zoomInBtn) zoomInBtn.disabled = zTarget >= ZOOM_MAX - 0.001;
    if (zoomOutBtn) zoomOutBtn.disabled = zTarget <= ZOOM_MIN + 0.001;
    if (zoomHint) zoomHint.hidden = zoom < 1.05;
    fig.dataset.zoom = zoom.toFixed(2);
    fig.dataset.yaw = String(Math.round((yaw * 180) / Math.PI));
    fig.dataset.pitch = String(Math.round((pitch * 180) / Math.PI));
    if (more) requestRender();
  }
  function requestRender() {
    if (!raf) raf = requestAnimationFrame(frame);
  }
  const wake = (ms = 1100) => {
    liveUntil = Math.max(liveUntil, performance.now() + ms);
    requestRender();
  };

  // ---- pointer: short tap = select, drag = turn ----
  const ray = new Raycaster();
  const pickAt = (clientX: number, clientY: number): SVGGElement | null => {
    const r = canvas.getBoundingClientRect();
    const ndc = new Vector2(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    rot.rotation.set(pitch, yaw, 0, "XYZ");
    scene.updateMatrixWorld();
    camera.updateMatrixWorld();
    ray.setFromCamera(ndc, camera);
    const pickable = units.filter((u) => u.mesh.visible && u.part && !u.part.classList.contains("is-static")).map((u) => u.mesh as Object3D);
    const hit = ray.intersectObjects(pickable, false)[0];
    return hit ? ((hit.object.userData.unit as Unit).part ?? null) : null;
  };
  let drag = false;
  let down: { id: number; x: number; y: number; lx: number; ly: number; t: number; type: string; pan: boolean } | null = null;
  const perPx = () => (Math.PI * 2) / Math.max(260, canvas.clientWidth * 1.05);
  // two fingers = pinch to zoom (and slide the view when zoomed in)
  const touches = new Map<number, { x: number; y: number }>();
  let pinch: { d0: number; z0: number; mx: number; my: number } | null = null;
  let gesturing = false;
  const panBy = (dx: number, dy: number) => {
    if (zoom <= 1.001) return;
    const wpp = (2 * camera.position.z * tanY) / zoom / Math.max(1, canvas.clientHeight);
    panX -= dx * wpp;
    panY += dy * wpp;
  };
  const pinchState = () => {
    const [a, b] = [...touches.values()];
    return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 };
  };
  canvas.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (e.pointerType !== "mouse") {
      touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (touches.size === 2) {
        const s = pinchState();
        pinch = { d0: s.d, z0: zoom, mx: s.mx, my: s.my };
        down = null;
        drag = false;
        canvas.classList.remove("is-dragging");
        anim = null;
        vel = 0;
        try { touches.forEach((_v, id) => canvas.setPointerCapture(id)); } catch { /* ignore */ }
        return;
      }
      if (touches.size > 2) return;
    }
    down = { id: e.pointerId, x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, t: performance.now(), type: e.pointerType, pan: e.pointerType === "mouse" && e.shiftKey };
    drag = false;
    vel = 0;
    anim = null;
  });
  canvas.addEventListener("pointermove", (e) => {
    if (touches.has(e.pointerId)) touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch) {
      if (touches.size >= 2 && !gesturing) {
        const s = pinchState();
        zoom = clampZoom(pinch.z0 * (s.d / pinch.d0));
        panBy(s.mx - pinch.mx, s.my - pinch.my);
        pinch.mx = s.mx;
        pinch.my = s.my;
        if (e.cancelable) e.preventDefault();
        requestRender();
      }
      return;
    }
    if (!down || e.pointerId !== down.id) {
      if (e.pointerType === "mouse" && !down) {
        const p = pickAt(e.clientX, e.clientY);
        canvas.style.cursor = p ? "pointer" : "";
        if (p !== hovered) {
          hovered = p;
          styleCache.clear();
          units.forEach(refreshUnit);
          requestRender();
        }
      }
      return;
    }
    if (!drag) {
      const mx = Math.abs(e.clientX - down.x), my = Math.abs(e.clientY - down.y);
      if (Math.hypot(mx, my) < 7) return;
      // on a touch screen an up/down swipe is left to the browser so the page scrolls
      if (down.type !== "mouse" && my > mx) {
        down = null;
        return;
      }
      drag = true;
      try { canvas.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      canvas.classList.add("is-dragging");
      fig.classList.add("bio-3d-turned");
    }
    const k = perPx();
    const dx = e.clientX - down.lx, dy = e.clientY - down.ly;
    if (down.pan) {
      panBy(dx, dy);
      vel = 0;
    } else {
      yaw += dx * k;
      pitch = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, pitch + dy * k));
      vel = reduceMotion() ? 0 : Math.max(-0.08, Math.min(0.08, dx * k));
    }
    down.lx = e.clientX;
    down.ly = e.clientY;
    if (e.cancelable) e.preventDefault();
    requestRender();
  });
  const end = (e: PointerEvent, cancelled: boolean) => {
    if (touches.delete(e.pointerId) && pinch) {
      if (touches.size < 2) pinch = null;
      return;
    }
    if (!down || e.pointerId !== down.id) return;
    const wasDrag = drag;
    const quick = performance.now() - down.t < 650;
    down = null;
    drag = false;
    canvas.classList.remove("is-dragging");
    if (!wasDrag && !cancelled && quick) {
      const p = pickAt(e.clientX, e.clientY);
      if (p) p.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    }
    if (wasDrag) requestRender();
  };
  canvas.addEventListener("pointerup", (e) => end(e, false));
  canvas.addEventListener("pointercancel", (e) => end(e, true));
  canvas.addEventListener("pointerleave", () => {
    if (hovered && !down) {
      hovered = null;
      styleCache.clear();
      units.forEach(refreshUnit);
      canvas.style.cursor = "";
      requestRender();
    }
  });

  // a two-finger gesture on the diagram belongs to the diagram (pinch), not to the page
  const blockPagePinch = (e: TouchEvent) => { if (e.touches.length >= 2 && e.cancelable) e.preventDefault(); };
  canvas.addEventListener("touchstart", blockPagePinch, { passive: false });
  canvas.addEventListener("touchmove", blockPagePinch, { passive: false });
  art.addEventListener("touchstart", blockPagePinch, { passive: false });
  art.addEventListener("touchmove", blockPagePinch, { passive: false });

  const goTo = (to: number[], ms: number) => {
    vel = 0;
    if (reduceMotion()) {
      [yaw, pitch, zoom, panX, panY] = to;
      anim = null;
    } else anim = { from: [yaw, pitch, zoom, panX, panY], to, t0: performance.now(), ms };
    requestRender();
  };
  const target = () => (anim ? anim.to.slice() : [yaw, pitch, zoom, panX, panY]);
  const turnTo = (ty: number, tp: number) => {
    const t = target();
    t[0] = ty;
    t[1] = tp;
    goTo(t, 650);
  };
  const zoomBy = (f: number, ms = 260) => {
    const t = target();
    t[2] = clampZoom(t[2] * f);
    if (t[2] <= 1) t[3] = t[4] = 0;
    goTo(t, ms);
  };
  // Reset view: back to the starting angle AND the starting zoom
  const reset = () => goTo([Math.round(yaw / (Math.PI * 2)) * Math.PI * 2, 0, 1, 0, 0], 650);
  fig.querySelector("[data-3d-zoom-in]")?.addEventListener("click", () => zoomBy(ZOOM_STEP));
  fig.querySelector("[data-3d-zoom-out]")?.addEventListener("click", () => zoomBy(1 / ZOOM_STEP));
  // Wheel over the diagram viewport zooms (plain scroll or trackpad pinch). Safari pinch uses gesture events.
  type GestureLike = Event & { scale?: number };
  let gestureZoom0 = 1;
  const wheelDelta = (e: WheelEvent) => {
    let dy = e.deltaY;
    if (e.deltaMode === 1) dy *= 16;
    else if (e.deltaMode === 2) dy *= Math.max(1, art.clientHeight);
    return Math.max(-80, Math.min(80, dy));
  };
  const onWheelZoom = (e: WheelEvent) => {
    e.preventDefault();
    e.stopPropagation();
    anim = null;
    const pinch = e.ctrlKey || e.metaKey;
    zoom = clampZoom(zoom * Math.exp(-wheelDelta(e) * (pinch ? 0.01 : 0.0035)));
    if (zoom <= 1) panX = panY = 0;
    requestRender();
  };
  const onGestureStart = (e: Event) => {
    e.preventDefault();
    e.stopPropagation();
    gesturing = true;
    gestureZoom0 = zoom;
    anim = null;
  };
  const onGestureChange = (e: Event) => {
    e.preventDefault();
    e.stopPropagation();
    const scale = (e as GestureLike).scale;
    if (!scale || !Number.isFinite(scale)) return;
    zoom = clampZoom(gestureZoom0 * scale);
    requestRender();
  };
  const onGestureEnd = (e: Event) => {
    e.preventDefault();
    e.stopPropagation();
    gesturing = false;
  };
  art.addEventListener("wheel", onWheelZoom, { passive: false });
  for (const el of [art, canvas]) {
    el.addEventListener("gesturestart", onGestureStart, { passive: false });
    el.addEventListener("gesturechange", onGestureChange, { passive: false });
    el.addEventListener("gestureend", onGestureEnd, { passive: false });
  }
  canvas.addEventListener("keydown", (e) => {
    const step = Math.PI / 12;
    if (e.key === "ArrowLeft") turnTo(yaw - step, pitch);
    else if (e.key === "ArrowRight") turnTo(yaw + step, pitch);
    else if (e.key === "ArrowUp") turnTo(yaw, Math.max(-Math.PI / 2, pitch - step));
    else if (e.key === "ArrowDown") turnTo(yaw, Math.min(Math.PI / 2, pitch + step));
    else if (e.key === "+" || e.key === "=") zoomBy(ZOOM_STEP);
    else if (e.key === "-" || e.key === "_") zoomBy(1 / ZOOM_STEP);
    else if (e.key === "r" || e.key === "R" || e.key === "Home") reset();
    else return;
    e.preventDefault();
  });
  fig.querySelector("[data-3d-reset]")?.addEventListener("click", reset);

  // for testing and for other scripts: turn to an angle in degrees
  (fig as HTMLElement & { bio3dTurn?: (y: number, p?: number) => void }).bio3dTurn = (y: number, p = 0) => {
    yaw = (y * Math.PI) / 180;
    pitch = (p * Math.PI) / 180;
    anim = null;
    vel = 0;
    requestRender();
  };

  (fig as HTMLElement & { bio3dZoom?: (z: number) => void }).bio3dZoom = (z: number) => {
    zoom = clampZoom(z);
    anim = null;
    requestRender();
  };

  (fig as HTMLElement & { bio3dPick?: (x: number, y: number) => string | null }).bio3dPick = (x: number, y: number) => pickAt(x, y)?.dataset.part ?? null;
  new MutationObserver(() => wake()).observe(fig, {
    subtree: true,
    attributes: true,
    attributeFilter: ["class", "transform", "cx", "cy", "data-sex", "data-phase", "data-stage", "data-mode"],
  });
  new ResizeObserver(resize).observe(art);

  refreshAll();
  fig.classList.add("is-3d");
  const ui = fig.querySelector<HTMLElement>(".bio-3d-ui");
  if (ui) ui.hidden = false;
  resize();
  wake(400);
  fig.dataset.bio3dMs = String(Math.round(performance.now() - t0));
  return true;
}

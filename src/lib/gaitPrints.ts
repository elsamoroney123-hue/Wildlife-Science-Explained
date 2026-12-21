/** Anatomical SVG footprints for Tracker Trails. Prints point along +x (direction of travel). */

export type PrintKind = "canid" | "mustelid" | "lagomorph-fore" | "lagomorph-hind" | "badger";

export type TrailPrint = {
  x: number;
  y: number;
  kind: PrintKind;
  hind?: boolean;
  rot?: number;
  scale?: number;
};

const NS = "http://www.w3.org/2000/svg";

const el = (name: string, attrs: Record<string, string>) => {
  const node = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  return node;
};

const oval = (cx: number, cy: number, rx: number, ry: number, fill: string, rot = 0, stroke?: string) =>
  el("ellipse", {
    cx: String(cx),
    cy: String(cy),
    rx: String(rx),
    ry: String(ry),
    fill,
    stroke: stroke || "none",
    "stroke-width": stroke ? "0.7" : "0",
    transform: rot ? `rotate(${rot} ${cx} ${cy})` : "",
  });

const claw = (x: number, y: number, len: number, fill: string, rot = 0) =>
  el("path", {
    d: `M ${x} ${y - 1.1} L ${x + len} ${y} L ${x} ${y + 1.1} Z`,
    fill,
    transform: rot ? `rotate(${rot} ${x} ${y})` : "",
  });

const shade = (fill: string) => (fill === "#BD7958" || fill === "#C4845A" ? "#6f3d28" : "#101410");

export function drawFootprint(kind: PrintKind, fill: string): SVGGElement {
  const g = document.createElementNS(NS, "g") as SVGGElement;
  const ink = shade(fill);

  if (kind === "canid") {
    // Red fox / dog: 3-lobed heel, four separate toes, claw ticks.
    g.append(
      oval(-11.5, 4.6, 5.4, 4.6, fill, -28, ink),
      oval(-13.4, 0, 4.6, 5.4, fill, 0, ink),
      oval(-11.5, -4.6, 5.4, 4.6, fill, 28, ink),
      oval(7.4, -9.4, 3.5, 4.2, fill, -32, ink),
      oval(11.6, -3.4, 3.7, 4.5, fill, -12, ink),
      oval(11.6, 3.4, 3.7, 4.5, fill, 12, ink),
      oval(7.4, 9.4, 3.5, 4.2, fill, 32, ink),
      claw(11.2, -13.6, 4.8, ink, -34),
      claw(15.8, -5.0, 5.0, ink, -12),
      claw(15.8, 5.0, 5.0, ink, 12),
      claw(11.2, 13.6, 4.8, ink, 34),
    );
    return g;
  }

  if (kind === "mustelid") {
    g.append(
      el("path", {
        d: "M -14.4 0 C -14.0 -9.2, -5.4 -12.0, 0.2 -9.4 C -4.2 -7.2, -6.8 -3.4, -6.6 0 C -6.8 3.4, -4.2 7.2, 0.2 9.4 C -5.4 12.0, -14.0 9.2, -14.4 0 Z",
        fill,
        stroke: ink,
        "stroke-width": "0.7",
      }),
      oval(6.2, -12.2, 2.9, 3.6, fill, -46, ink),
      oval(11.0, -6.6, 3.0, 3.9, fill, -22, ink),
      oval(12.8, 0, 3.1, 4.1, fill, 0, ink),
      oval(11.0, 6.6, 3.0, 3.9, fill, 22, ink),
      oval(6.2, 12.2, 2.9, 3.6, fill, 46, ink),
      claw(9.2, -16.0, 3.8, ink, -50),
      claw(14.4, -9.2, 4.0, ink, -24),
      claw(16.4, 0, 4.0, ink),
      claw(14.4, 9.2, 4.0, ink, 24),
      claw(9.2, 16.0, 3.8, ink, 50),
    );
    return g;
  }

  if (kind === "lagomorph-hind") {
    g.append(
      el("path", {
        d: "M -24 0 C -23.2 -6.2, -13.0 -8.4, -3.2 -7.0 C 4.2 -6.0, 8.6 -3.2, 9.4 0 C 8.6 3.2, 4.2 6.0, -3.2 7.0 C -13.0 8.4, -23.2 6.2, -24 0 Z",
        fill,
        stroke: ink,
        "stroke-width": "0.7",
      }),
      oval(15.6, -8.0, 3.0, 4.4, fill, -18, ink),
      oval(19.0, -2.7, 3.1, 4.6, fill, -6, ink),
      oval(19.0, 2.7, 3.1, 4.6, fill, 6, ink),
      oval(15.6, 8.0, 3.0, 4.4, fill, 18, ink),
      claw(18.6, -12.2, 4.0, ink, -18),
      claw(22.4, -4.2, 4.2, ink, -6),
      claw(22.4, 4.2, 4.2, ink, 6),
      claw(18.6, 12.2, 4.0, ink, 18),
    );
    return g;
  }

  if (kind === "lagomorph-fore") {
    g.append(
      oval(-5.2, 0, 7.2, 6.4, fill, 0, ink),
      oval(5.6, -7.4, 2.9, 3.6, fill, -26, ink),
      oval(8.8, -2.6, 3.0, 3.9, fill, -8, ink),
      oval(8.8, 2.6, 3.0, 3.9, fill, 8, ink),
      oval(5.6, 7.4, 2.9, 3.6, fill, 26, ink),
      claw(8.6, -11.0, 3.4, ink, -28),
      claw(12.0, -3.8, 3.5, ink, -8),
      claw(12.0, 3.8, 3.5, ink, 8),
      claw(8.6, 11.0, 3.4, ink, 28),
    );
    return g;
  }

  g.append(
    el("path", {
      d: "M -16.4 1.8 C -17.6 -8.2, -8.8 -13.2, 0.6 -11.4 C 9.4 -10.0, 14.2 -5.0, 13.0 2.4 C 11.8 9.0, 4.4 12.4, -3.4 11.6 C -11.4 10.6, -15.2 7.6, -16.4 1.8 Z",
      fill,
      stroke: ink,
      "stroke-width": "0.7",
    }),
    oval(16.8, -13.6, 3.2, 3.6, fill, -8, ink),
    oval(20.0, -7.0, 3.3, 3.8, fill, -4, ink),
    oval(21.0, 0, 3.4, 4.0, fill, 0, ink),
    oval(20.0, 7.0, 3.3, 3.8, fill, 4, ink),
    oval(16.8, 13.6, 3.2, 3.6, fill, 8, ink),
    claw(19.8, -18.8, 9.0, ink, -6),
    claw(23.6, -10.0, 9.4, ink, -3),
    claw(25.0, 0, 9.8, ink),
    claw(23.6, 10.0, 9.4, ink, 3),
    claw(19.8, 18.8, 9.0, ink, 6),
  );
  return g;
}

export function placePrint(print: TrailPrint, fill: string): SVGGElement {
  const wrap = document.createElementNS(NS, "g") as SVGGElement;
  const scale = print.scale ?? 1;
  const rot = print.rot ?? 0;
  wrap.setAttribute("transform", `translate(${print.x} ${print.y}) rotate(${rot}) scale(${scale})`);
  wrap.appendChild(drawFootprint(print.kind, fill));
  return wrap;
}

export const FRONT_FILL = "#2F362F";
export const HIND_FILL = "#BD7958";

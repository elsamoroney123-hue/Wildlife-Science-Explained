/**
 * Depth settings for the 3D Biology diagrams (Elsa, Dec 2026).
 * The 2D drawings are side views (x = head to tail, y = up/down). These numbers add the third dimension:
 * how thick each part is and how far it sits from the bird's midline (z). Units are the drawing's own units
 * (a songbird skeleton is about 600 units long). + z is the side facing the viewer (the bird's left side).
 */
export interface PartCfg {
  /** centre depth of the part (0 = midline) */
  z?: number;
  /** paired parts (legs, wings, ribs...): two mirrored copies at +/- this distance from the midline */
  pair?: number | ((x: number, y: number, u: number, v: number) => number);
  /** thickness in z (otherwise worked out from the shape's width, so bones come out round) */
  t?: number;
  /** thickness scales from a to b across the part (u = left to right, v = top to bottom) */
  taper?: [number, number, "u" | "v"];
  /** small extra z per element in drawing order, for overlapping flat feathers */
  stack?: number;
  /** circles and ellipses become balls (default) or flat discs */
  sphere?: boolean;
  /** depth radius of balls as a share of their smaller radius (default 1) */
  rz?: number;
  /** see-through multiplier (the body outline is lighter in 3D so the organs inside show) */
  alpha?: number;
  /** tubes (strokes): sideways wiggle in z, for coiled guts */
  wobble?: number;
}
export interface DiagramCfg {
  parts: Record<string, PartCfg>;
  classes?: Record<string, PartCfg>;
  /** extra z added to every point, for curved sheets such as a spread wing */
  bend?: (x: number, y: number) => number;
  /** a whole skeleton diagram of its own (not the songbird): parts inside .skel use this config, not skeletonCfg */
  skeletal?: boolean;
}

const wingSplay = (_x: number, y: number) => 34 + 0.32 * Math.max(0, 262 - y);

export const skeletonCfg: DiagramCfg = {
  parts: {
    skull: { t: 60 },
    "sclerotic-ring": { pair: 29, t: 8, sphere: false },
    premaxilla: { t: 30, taper: [0.15, 1, "u"] },
    mandible: { pair: (_x, _y, u) => 2 + 15 * u, t: 6 },
    quadrate: { pair: 20, t: 6 },
    cervical: {},
    thoracic: {},
    synsacrum: { t: 26 },
    pelvis: { pair: 20, t: 8 },
    caudal: {},
    pygostyle: { t: 7 },
    scapula: { pair: 30, t: 6 },
    coracoid: { pair: (_x, _y, _u, v) => 24 - 6 * v },
    furcula: { pair: (_x, _y, _u, v) => 3 + 20 * (1 - v), t: 6 },
    sternum: { t: 48 },
    keel: { t: 5 },
    ribs: { pair: (_x, _y, _u, v) => 8 + 20 * v + 15 * Math.sin(Math.PI * v), t: 5 },
    uncinate: { pair: 30, t: 4 },
    humerus: { pair: wingSplay },
    radius: { pair: wingSplay },
    ulna: { pair: wingSplay },
    carpometacarpus: { pair: wingSplay },
    alula: { pair: wingSplay },
    phalanges: { pair: wingSplay },
    femur: { pair: 24 },
    patella: { pair: 24 },
    fibula: { pair: 22 },
    tibiotarsus: { pair: 22 },
    tarsometatarsus: { pair: 20 },
    toes: { pair: 20, t: 6 },
  },
  classes: { perch: { z: 0 } },
};

const soft: Record<string, PartCfg> = {
  "body-outline": { t: 112, alpha: 0.42 },
  "leg-skin": { pair: 22 },
};

export const configs: Record<string, DiagramCfg> = {
  skeleton: skeletonCfg,
  body: {
    parts: {
      pectoralis: { pair: 17, t: 22 },
      supracoracoideus: { pair: 8, t: 12 },
      ovary: { z: 16 },
      infundibulum: { z: 14 },
      magnum: { z: 12 },
      isthmus: { z: 10 },
      "shell-gland": { z: 9 },
      vagina: { z: 7 },
      testes: {},
      ductus: { pair: 10 },
      cloaca: {},
    },
    classes: { ...soft, testis: { z: 12 }, "testis--far": { z: -12 }, follicle: { z: 20 } },
  },
  respiratory: {
    parts: {
      trachea: {},
      syrinx: {},
      lungs: { pair: 15, t: 16 },
      "sac-cervical": { pair: 10 },
      "sac-clavicular": {},
      "sac-ant-thoracic": { pair: 22 },
      "sac-post-thoracic": { pair: 24 },
      "sac-abdominal": { pair: 20 },
    },
    classes: { ...soft, "tube--thin": { pair: 8 } },
  },
  digestive: {
    parts: {
      beak: { t: 30, taper: [0.15, 1, "u"] },
      tongue: { t: 6 },
      liver: { pair: 10, t: 22 },
      oesophagus: {},
      crop: { z: 6 },
      proventriculus: {},
      gizzard: {},
      intestine: { wobble: 12 },
      pancreas: { z: -6 },
      caeca: { pair: 7 },
      rectum: {},
      cloaca: {},
    },
    classes: soft,
  },
  feather: {
    parts: {
      "vane-inner": { t: 1.6 },
      "vane-outer": { t: 1.6 },
      rachis: {},
      calamus: {},
      barbs: { z: 3 },
      "barbules-prox": { z: 3 },
      "barbules-dist": { z: 3 },
      hooklets: { z: 3.6 },
      contour: { t: 1.6 },
      down: {},
    },
    classes: { lens: { t: 3, sphere: false } },
  },
  wing: {
    parts: {
      primaries: { t: 2.2, stack: 0.5, z: 0 },
      secondaries: { t: 2.2, stack: 0.5, z: 0.6 },
      tertials: { t: 2.2, stack: 0.5, z: 2.5 },
      "primary-coverts": { t: 2, stack: 0.5, z: 5 },
      "greater-coverts": { t: 2, stack: 0.4, z: 5 },
      "median-coverts": { t: 2, stack: 0.35, z: 9 },
      "lesser-coverts": { t: 2, stack: 0.25, z: 14, rz: 0.15 },
      alula: { t: 2.2, stack: 0.5, z: 10 },
    },
    bend: (_x, y) => 16 * Math.sin(Math.PI * Math.min(1, Math.max(0, (y - 70) / 360))),
  },
};


/* ---- Study bone quiz skeletons (Dec 2026): same depth rules, own part ids. "skeletal" = every part inside .skel uses this config ---- */
const ribArc = (k: number, base = 8) => (_x: number, _y: number, _u: number, v: number) => base + k * Math.sin(Math.PI * Math.min(1, v * 0.85 + 0.15));
configs["skeleton-mammal"] = {
  skeletal: true,
  parts: {
    skull: { t: 70 }, mandible: { pair: (_x, _y, u) => 6 + 22 * u, t: 6 },
    cervical: {}, thoracic: {}, lumbar: {}, sacrum: { t: 30 }, caudal: {},
    ribs: { pair: ribArc(34, 10), t: 5 }, sternum: {}, scapula: { pair: 40, t: 6 },
    humerus: { pair: 38 }, radius: { pair: 36 }, ulna: { pair: 36 }, carpals: { pair: 34 }, metacarpals: { pair: 32 }, "phalanges-fore": { pair: 32 },
    pelvis: { pair: 22, t: 8 }, femur: { pair: 34 }, patella: { pair: 36 }, tibia: { pair: 32 }, fibula: { pair: 36 }, tarsals: { pair: 30 }, metatarsals: { pair: 30 }, "phalanges-hind": { pair: 30 },
  },
};
configs["skeleton-fish"] = {
  skeletal: true,
  parts: {
    skull: { t: 50 }, premaxilla: { pair: 8, t: 6 }, mandible: { pair: (_x, _y, u) => 4 + 16 * u, t: 5 }, operculum: { pair: 24, t: 4 }, cleithrum: { pair: 22, t: 5 },
    vertebrae: {}, spines: { t: 3 }, ribs: { pair: ribArc(18, 6), t: 3 }, pterygiophores: { t: 3 },
    "dorsal-spiny": { t: 2 }, "dorsal-soft": { t: 2 }, "anal-fin": { t: 2 }, "pectoral-fin": { pair: 26, t: 2 }, "pelvic-fin": { pair: 10, t: 2 }, hypural: { t: 6 }, "caudal-fin": { t: 2 },
  },
};
configs["skeleton-frog"] = {
  skeletal: true,
  parts: {
    skull: { t: 80 }, mandible: { pair: (_x, _y, u) => 6 + 30 * u, t: 5 }, vertebrae: {}, sacral: { t: 40 }, urostyle: {}, ilium: { pair: 16 },
    scapula: { pair: 40, t: 6 }, humerus: { pair: 42 }, radioulna: { pair: 44 }, hand: { pair: 44, t: 3 },
    femur: { pair: 40 }, tibiofibula: { pair: 46 }, tarsals: { pair: 44 }, foot: { pair: 44, t: 3 },
  },
};
configs["skeleton-lizard"] = {
  skeletal: true,
  parts: {
    skull: { t: 40 }, mandible: { pair: (_x, _y, u) => 3 + 16 * u, t: 4 }, cervical: {}, dorsal: {}, ribs: { pair: ribArc(22, 6), t: 3 }, sacral: {}, caudal: {},
    girdle: { pair: 20, t: 5 }, humerus: { pair: 30 }, radius: { pair: 36 }, ulna: { pair: 36 }, forefoot: { pair: 40, t: 3 },
    pelvis: { pair: 16, t: 6 }, femur: { pair: 30 }, tibia: { pair: 38 }, fibula: { pair: 38 }, hindfoot: { pair: 42, t: 3 },
  },
};

/** thin markings drawn on a surface (they sit on the part's faces instead of being parts of their own) */
export const decalClasses = ["bone-line", "nostril", "socket", "foramen", "orbit", "parab", "fibre", "barb"];

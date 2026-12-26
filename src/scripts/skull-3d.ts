/**
 * Stylised 3D mammal skulls for the Study skull quiz.
 * Built with Three.js. Pinch, trackpad pinch (ctrl/cmd + wheel) and Safari gesture events
 * zoom only this canvas: the same handling as the Biology 3D skeleton viewer.
 */
import {
  AmbientLight, CanvasTexture, Color, DirectionalLight, Group, HemisphereLight, Mesh,
  MeshLambertMaterial, PerspectiveCamera, Raycaster, Scene, SphereGeometry, CylinderGeometry,
  ConeGeometry, TorusGeometry, Vector2, WebGLRenderer, Box3, Vector3, SRGBColorSpace,
} from "three";

export type SkullKind = "fox" | "badger" | "deer";
export interface SkullPart {
  id: string;
  label: string;
  info: string;
}

const BONE = "#f3ead6";
const BONE_DARK = "#e2d3b4";
const TOOTH = "#fffaf0";
const HILITE = "#f2c6d0";
const WRONG = "#e9b08f";

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const ZOOM_MIN = 0.7;
const ZOOM_MAX = 2.8;
const ZOOM_STEP = 1.18;

function mat(color: string) {
  return new MeshLambertMaterial({ color: new Color().setStyle(color, SRGBColorSpace) });
}

function add(parent: Group, mesh: Mesh, part: string) {
  mesh.userData.part = part;
  mesh.castShadow = false;
  parent.add(mesh);
  return mesh;
}

function tooth(parent: Group, part: string, x: number, y: number, z: number, h: number, r: number, rotX = 0) {
  const m = new Mesh(new ConeGeometry(r, h, 8), mat(TOOTH));
  m.position.set(x, y, z);
  m.rotation.x = rotX;
  add(parent, m, part);
}

function molar(parent: Group, part: string, x: number, y: number, z: number, sx: number, sy: number, sz: number) {
  const m = new Mesh(new SphereGeometry(1, 10, 8), mat(TOOTH));
  m.scale.set(sx, sy, sz);
  m.position.set(x, y, z);
  add(parent, m, part);
}

export const skullParts: Record<SkullKind, SkullPart[]> = {
  fox: [
    { id: "incisors", label: "Incisors", info: "Small front teeth for nipping and grooming. A fox has six upper and six lower incisors." },
    { id: "canines", label: "Canines", info: "Long, pointed stabbing teeth. In a carnivore they grip and kill prey." },
    { id: "carnassials", label: "Carnassials", info: "The slicing cheek teeth: the last upper premolar and first lower molar. They shear meat like scissors." },
    { id: "molars", label: "Molars", info: "Fox molars are smaller than a badger's or a deer's. They crush a little food, but slicing matters more." },
    { id: "sagittal", label: "Sagittal crest", info: "A ridge along the top of the braincase. Strong jaw muscles attach here." },
    { id: "zygomatic", label: "Zygomatic arch", info: "The cheekbone arch. Jaw muscles pass under it, and it protects the eye from the side." },
    { id: "orbit", label: "Orbit", info: "The eye socket. In a fox the orbits face partly forwards, which helps judge distance when hunting." },
    { id: "mandible", label: "Mandible", info: "The lower jaw. In mammals each side is a single bone, the dentary, hinged to the skull." },
  ],
  badger: [
    { id: "incisors", label: "Incisors", info: "Badgers use their incisors to nip and scrape food, from worms to fruit." },
    { id: "canines", label: "Canines", info: "Stout canines help a badger dig, bite and defend itself." },
    { id: "carnassials", label: "Carnassials", info: "Badgers still have carnassials, but they are less blade-like than a fox's because the diet is mixed." },
    { id: "molars", label: "Molars", info: "Broad crushing molars grind earthworms, beetles, bulbs and fruit: the omnivore toolkit." },
    { id: "sagittal", label: "Sagittal crest", info: "A strong sagittal crest anchors the powerful jaw muscles of a digging omnivore." },
    { id: "zygomatic", label: "Zygomatic arch", info: "Wide cheek arches leave room for large jaw muscles." },
    { id: "orbit", label: "Orbit", info: "The eye socket. Badger eyes are relatively small; smell and hearing do much of the night work." },
    { id: "mandible", label: "Mandible", info: "A deep, strong lower jaw that can crush and chew a mixed diet." },
  ],
  deer: [
    { id: "incisors", label: "Lower incisors", info: "Deer have lower incisors that press against a hard dental pad in the upper jaw. There are no upper incisors." },
    { id: "diastema", label: "Diastema", info: "A long gap between the front teeth and the cheek teeth. The tongue uses this space when gathering leaves and grass." },
    { id: "molars", label: "Grinding molars", info: "Broad molars with ridges grind plant food from side to side." },
    { id: "zygomatic", label: "Zygomatic arch", info: "The cheekbone arch. In deer it is lighter than in a biting carnivore." },
    { id: "orbit", label: "Orbit", info: "Large eye sockets set well to the side give a wide field of view for spotting danger." },
    { id: "mandible", label: "Mandible", info: "The lower jaw swings sideways so the molars can grind plants." },
  ],
};

function buildFox(root: Group) {
  const brain = add(root, new Mesh(new SphereGeometry(0.78, 22, 16), mat(BONE)), "sagittal");
  brain.scale.set(1.05, 0.92, 0.95);
  brain.position.set(0.55, 0.42, 0);
  const face = add(root, new Mesh(new SphereGeometry(0.48, 18, 14), mat(BONE)), "orbit");
  face.scale.set(1.15, 0.85, 0.9);
  face.position.set(-0.15, 0.28, 0);
  const snout = add(root, new Mesh(new CylinderGeometry(0.16, 0.28, 1.35, 14), mat(BONE)), "incisors");
  snout.rotation.z = Math.PI / 2;
  snout.position.set(-1.05, 0.12, 0);
  const nose = add(root, new Mesh(new SphereGeometry(0.14, 12, 10), mat(BONE_DARK)), "incisors");
  nose.position.set(-1.72, 0.14, 0);
  const crest = add(root, new Mesh(new CylinderGeometry(0.045, 0.07, 0.85, 8), mat("#cbb892")), "sagittal");
  crest.rotation.z = Math.PI / 2;
  crest.position.set(0.55, 1.05, 0);
  for (const z of [-0.55, 0.55]) {
    const arch = add(root, new Mesh(new TorusGeometry(0.34, 0.055, 8, 16, Math.PI), mat(BONE)), "zygomatic");
    arch.rotation.x = Math.PI / 2;
    arch.position.set(0.05, 0.22, z);
    const eye = add(root, new Mesh(new TorusGeometry(0.2, 0.04, 8, 16), mat("#8d7d62")), "orbit");
    eye.position.set(-0.05, 0.42, z * 0.72);
  }
  const jaw = add(root, new Mesh(new CylinderGeometry(0.08, 0.14, 1.55, 10), mat(BONE)), "mandible");
  jaw.rotation.z = Math.PI / 2.05;
  jaw.position.set(-0.55, -0.28, 0);
  for (const z of [-0.1, -0.05, 0, 0.05, 0.1]) {
    tooth(root, "incisors", -1.62, -0.02, z, 0.18, 0.03, Math.PI);
    tooth(root, "incisors", -1.55, -0.22, z, 0.16, 0.028, 0);
  }
  for (const z of [-0.16, 0.16]) {
    tooth(root, "canines", -1.38, -0.12, z, 0.62, 0.07, Math.PI);
    tooth(root, "canines", -1.28, -0.32, z, 0.52, 0.065, 0);
  }
  for (const z of [-0.2, 0.2]) {
    molar(root, "carnassials", -0.62, -0.02, z, 0.14, 0.09, 0.08);
    molar(root, "carnassials", -0.55, -0.24, z, 0.13, 0.08, 0.08);
    molar(root, "molars", -0.32, -0.02, z, 0.1, 0.07, 0.07);
    molar(root, "molars", -0.28, -0.24, z, 0.09, 0.06, 0.07);
  }
}

function buildBadger(root: Group) {
  const brain = add(root, new Mesh(new SphereGeometry(0.82, 22, 16), mat(BONE)), "sagittal");
  brain.scale.set(1.1, 0.88, 1.05);
  brain.position.set(0.5, 0.38, 0);
  const face = add(root, new Mesh(new SphereGeometry(0.5, 18, 14), mat(BONE)), "orbit");
  face.scale.set(1.05, 0.8, 1);
  face.position.set(-0.15, 0.24, 0);
  const snout = add(root, new Mesh(new CylinderGeometry(0.2, 0.32, 1.05, 14), mat(BONE)), "incisors");
  snout.rotation.z = Math.PI / 2;
  snout.position.set(-0.95, 0.1, 0);
  const crest = add(root, new Mesh(new CylinderGeometry(0.055, 0.09, 1.05, 8), mat("#cbb892")), "sagittal");
  crest.rotation.z = Math.PI / 2;
  crest.position.set(0.48, 1.05, 0);
  for (const z of [-0.62, 0.62]) {
    const arch = add(root, new Mesh(new TorusGeometry(0.38, 0.06, 8, 16, Math.PI), mat(BONE)), "zygomatic");
    arch.rotation.x = Math.PI / 2;
    arch.position.set(0.05, 0.18, z);
    const eye = add(root, new Mesh(new TorusGeometry(0.16, 0.035, 8, 16), mat("#8d7d62")), "orbit");
    eye.position.set(-0.08, 0.38, z * 0.7);
  }
  const jaw = add(root, new Mesh(new CylinderGeometry(0.1, 0.16, 1.4, 10), mat(BONE)), "mandible");
  jaw.rotation.z = Math.PI / 2.05;
  jaw.position.set(-0.45, -0.3, 0);
  for (const z of [-0.12, -0.06, 0, 0.06, 0.12]) {
    tooth(root, "incisors", -1.45, -0.02, z, 0.16, 0.032, Math.PI);
    tooth(root, "incisors", -1.38, -0.24, z, 0.14, 0.03, 0);
  }
  for (const z of [-0.18, 0.18]) {
    tooth(root, "canines", -1.2, -0.1, z, 0.4, 0.07, Math.PI);
    tooth(root, "canines", -1.1, -0.3, z, 0.34, 0.065, 0);
  }
  for (const z of [-0.24, 0.24]) {
    molar(root, "carnassials", -0.55, -0.02, z, 0.13, 0.09, 0.1);
    molar(root, "molars", -0.28, -0.02, z, 0.16, 0.09, 0.13);
    molar(root, "molars", -0.24, -0.26, z, 0.15, 0.08, 0.12);
  }
}

function buildDeer(root: Group) {
  const brain = add(root, new Mesh(new SphereGeometry(0.72, 22, 16), mat(BONE)), "orbit");
  brain.scale.set(1.0, 0.9, 0.95);
  brain.position.set(0.55, 0.42, 0);
  const face = add(root, new Mesh(new SphereGeometry(0.42, 18, 14), mat(BONE)), "orbit");
  face.position.set(-0.05, 0.3, 0);
  const snout = add(root, new Mesh(new CylinderGeometry(0.14, 0.26, 1.7, 14), mat(BONE)), "diastema");
  snout.rotation.z = Math.PI / 2;
  snout.position.set(-1.05, 0.16, 0);
  const pad = add(root, new Mesh(new SphereGeometry(0.16, 12, 10), mat(BONE_DARK)), "incisors");
  pad.scale.set(1.1, 0.5, 1.15);
  pad.position.set(-1.88, 0.1, 0);
  for (const z of [-0.52, 0.52]) {
    const arch = add(root, new Mesh(new TorusGeometry(0.3, 0.045, 8, 16, Math.PI), mat(BONE)), "zygomatic");
    arch.rotation.x = Math.PI / 2;
    arch.position.set(0.12, 0.24, z);
    const eye = add(root, new Mesh(new TorusGeometry(0.24, 0.04, 8, 16), mat("#8d7d62")), "orbit");
    eye.position.set(0.08, 0.46, z * 0.78);
  }
  const jaw = add(root, new Mesh(new CylinderGeometry(0.07, 0.13, 1.85, 10), mat(BONE)), "mandible");
  jaw.rotation.z = Math.PI / 2.1;
  jaw.position.set(-0.55, -0.26, 0);
  for (const z of [-0.1, -0.05, 0, 0.05, 0.1]) {
    tooth(root, "incisors", -1.78, -0.16, z, 0.16, 0.028, 0);
  }
  const gap = add(root, new Mesh(new CylinderGeometry(0.035, 0.035, 0.72, 8), mat("#d9ccb0")), "diastema");
  gap.rotation.z = Math.PI / 2;
  gap.position.set(-1.15, 0.02, 0);
  for (const z of [-0.2, 0.2]) {
    for (let i = 0; i < 5; i++) {
      molar(root, "molars", -0.55 + i * 0.16, 0.0, z, 0.09, 0.07, 0.1);
      molar(root, "molars", -0.5 + i * 0.16, -0.22, z, 0.09, 0.065, 0.1);
    }
  }
}

export function initSkullViewer(host: HTMLElement, kind: SkullKind, onPick: (id: string) => void) {
  const canvas = document.createElement("canvas");
  canvas.className = "bio-3d-canvas skull-canvas";
  canvas.tabIndex = 0;
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "Turnable 3D skull. Drag to turn, pinch to zoom, tap a tooth or bone.");
  canvas.style.touchAction = "none";
  host.appendChild(canvas);

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  const scene = new Scene();
  const camera = new PerspectiveCamera(38, 1, 0.1, 40);
  scene.add(new HemisphereLight(0xfff6e8, 0x8a9078, 0.95));
  const key = new DirectionalLight(0xffffff, 0.85);
  key.position.set(3, 4, 5);
  scene.add(key);
  scene.add(new AmbientLight(0xffffff, 0.25));

  const root = new Group();
  if (kind === "fox") buildFox(root);
  else if (kind === "badger") buildBadger(root);
  else buildDeer(root);
  scene.add(root);

  const box = new Box3().setFromObject(root);
  const centre = box.getCenter(new Vector3());
  root.position.sub(centre);
  const size = box.getSize(new Vector3());
  const fit = 3.4 / Math.max(size.x, size.y, size.z);

  let yaw = 0.15;
  let pitch = 0.18;
  let zoom = 1;
  let panX = 0;
  let panY = 0;
  let dragging = false;
  let gesturing = false;
  let lastX = 0;
  let lastY = 0;
  let moved = 0;
  let pinch0 = 0;
  let zoom0 = 1;
  const pointers = new Map<number, { x: number; y: number }>();

  const resize = () => {
    const w = host.clientWidth || 320;
    const h = Math.max(280, Math.round(w * 0.72));
    host.style.height = h + "px";
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    draw();
  };
  const draw = () => {
    root.rotation.set(pitch, yaw, 0);
    root.scale.setScalar(fit);
    camera.position.set(panX, panY, 6.4 / zoom);
    camera.lookAt(panX, panY, 0);
    renderer.render(scene, camera);
  };
  const clampZoom = (z: number) => clamp(z, ZOOM_MIN, ZOOM_MAX);

  const highlight = (id: string | null, wrongId?: string) => {
    root.traverse((obj) => {
      const mesh = obj as Mesh;
      if (!mesh.isMesh) return;
      const part = mesh.userData.part as string | undefined;
      const m = mesh.material as MeshLambertMaterial;
      if (!part) return;
      if (id && part === id) m.color.setStyle(HILITE, SRGBColorSpace);
      else if (wrongId && part === wrongId) m.color.setStyle(WRONG, SRGBColorSpace);
      else if (part === "incisors" || part === "canines" || part === "carnassials" || part === "molars") m.color.setStyle(TOOTH, SRGBColorSpace);
      else if (part === "sagittal" || part === "orbit") m.color.setStyle(BONE_DARK, SRGBColorSpace);
      else m.color.setStyle(BONE, SRGBColorSpace);
    });
    draw();
  };

  const pick = (cx: number, cy: number) => {
    const rect = canvas.getBoundingClientRect();
    const ndc = new Vector2(((cx - rect.left) / rect.width) * 2 - 1, -((cy - rect.top) / rect.height) * 2 + 1);
    const ray = new Raycaster();
    ray.setFromCamera(ndc, camera);
    const hits = ray.intersectObjects(root.children, true);
    const hit = hits.find((h) => (h.object as Mesh).userData.part);
    if (hit) onPick((hit.object as Mesh).userData.part as string);
  };

  canvas.addEventListener("pointerdown", (e) => {
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    dragging = true;
    moved = 0;
    lastX = e.clientX;
    lastY = e.clientY;
    if (pointers.size === 2) {
      const pts = [...pointers.values()];
      pinch0 = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      zoom0 = zoom;
    }
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      const pts = [...pointers.values()];
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (pinch0 > 0) zoom = clampZoom(zoom0 * (dist / pinch0));
      draw();
      return;
    }
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    moved += Math.abs(dx) + Math.abs(dy);
    if (zoom > 1.05 && e.shiftKey) {
      panX -= dx * 0.005;
      panY += dy * 0.005;
    } else {
      yaw += dx * 0.01;
      pitch = clamp(pitch + dy * 0.01, -0.9, 0.9);
    }
    lastX = e.clientX;
    lastY = e.clientY;
    draw();
  });
  const endPointer = (e: PointerEvent) => {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch0 = 0;
    if (dragging && moved < 8 && pointers.size === 0) pick(e.clientX, e.clientY);
    dragging = pointers.size > 0;
  };
  canvas.addEventListener("pointerup", endPointer);
  canvas.addEventListener("pointercancel", endPointer);

  const blockPagePinch = (e: TouchEvent) => { if (e.touches.length >= 2 && e.cancelable) e.preventDefault(); };
  canvas.addEventListener("touchstart", blockPagePinch, { passive: false });
  canvas.addEventListener("touchmove", blockPagePinch, { passive: false });
  host.addEventListener("touchstart", blockPagePinch, { passive: false });
  host.addEventListener("touchmove", blockPagePinch, { passive: false });

  type GestureLike = Event & { scale?: number };
  let gestureZoom0 = 1;
  const wheelDelta = (e: WheelEvent) => {
    let dy = e.deltaY;
    if (e.deltaMode === 1) dy *= 16;
    else if (e.deltaMode === 2) dy *= Math.max(1, host.clientHeight);
    return Math.max(-80, Math.min(80, dy));
  };
  const onPinchWheel = (e: WheelEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const pinch = e.ctrlKey || e.metaKey;
    zoom = clampZoom(zoom * Math.exp(-wheelDelta(e) * (pinch ? 0.01 : 0.0035)));
    draw();
  };
  const onGestureStart = (e: Event) => {
    e.preventDefault();
    e.stopPropagation();
    gesturing = true;
    gestureZoom0 = zoom;
  };
  const onGestureChange = (e: Event) => {
    e.preventDefault();
    e.stopPropagation();
    const scale = (e as GestureLike).scale;
    if (!scale || !Number.isFinite(scale)) return;
    zoom = clampZoom(gestureZoom0 * scale);
    draw();
  };
  const onGestureEnd = (e: Event) => {
    e.preventDefault();
    e.stopPropagation();
    gesturing = false;
  };
  for (const el of [host, canvas]) {
    el.addEventListener("wheel", onPinchWheel, { passive: false });
    el.addEventListener("gesturestart", onGestureStart, { passive: false });
    el.addEventListener("gesturechange", onGestureChange, { passive: false });
    el.addEventListener("gestureend", onGestureEnd, { passive: false });
  }
  canvas.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") yaw -= Math.PI / 12;
    else if (e.key === "ArrowRight") yaw += Math.PI / 12;
    else if (e.key === "ArrowUp") pitch = clamp(pitch - Math.PI / 18, -0.9, 0.9);
    else if (e.key === "ArrowDown") pitch = clamp(pitch + Math.PI / 18, -0.9, 0.9);
    else if (e.key === "+" || e.key === "=") zoom = clampZoom(zoom * ZOOM_STEP);
    else if (e.key === "-" || e.key === "_") zoom = clampZoom(zoom / ZOOM_STEP);
    else if (e.key === "r" || e.key === "R" || e.key === "Home") { yaw = 0.7; pitch = 0.18; zoom = 1; panX = 0; panY = 0; }
    else return;
    e.preventDefault();
    draw();
  });

  const zoomBy = (f: number) => { zoom = clampZoom(zoom * f); draw(); };
  const reset = () => { yaw = 0.15; pitch = 0.18; zoom = 1; panX = 0; panY = 0; highlight(null); };
  window.addEventListener("resize", resize);
  resize();

  return { highlight, zoomBy, reset, kind, gesturing: () => gesturing };
}

export type SkullViewer = ReturnType<typeof initSkullViewer>;

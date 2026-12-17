/** The 28 UK birds in the Biology section, in display order. */
import type { BirdContent } from "./types";
import photos from "./photos.json";
import { refLibrary, speciesRefs, type Ref } from "./refs";

export interface BirdSummary {
  slug: string;
  name: string;
  sci: string;
  family: string;
  group: string;
}

export const birdList: BirdSummary[] = [
  { slug: "robin", name: "Robin", sci: "Erithacus rubecula", family: "Muscicapidae (Old World flycatchers and chats)", group: "Garden birds" },
  { slug: "blackbird", name: "Blackbird", sci: "Turdus merula", family: "Turdidae (thrushes)", group: "Garden birds" },
  { slug: "blue-tit", name: "Blue tit", sci: "Cyanistes caeruleus", family: "Paridae (tits)", group: "Garden birds" },
  { slug: "great-tit", name: "Great tit", sci: "Parus major", family: "Paridae (tits)", group: "Garden birds" },
  { slug: "house-sparrow", name: "House sparrow", sci: "Passer domesticus", family: "Passeridae (Old World sparrows)", group: "Garden birds" },
  { slug: "starling", name: "Starling", sci: "Sturnus vulgaris", family: "Sturnidae (starlings)", group: "Garden birds" },
  { slug: "wren", name: "Wren", sci: "Troglodytes troglodytes", family: "Troglodytidae (wrens)", group: "Garden birds" },
  { slug: "goldcrest", name: "Goldcrest", sci: "Regulus regulus", family: "Regulidae (kinglets)", group: "Woodland birds" },
  { slug: "chaffinch", name: "Chaffinch", sci: "Fringilla coelebs", family: "Fringillidae (finches)", group: "Garden birds" },
  { slug: "goldfinch", name: "Goldfinch", sci: "Carduelis carduelis", family: "Fringillidae (finches)", group: "Garden birds" },
  { slug: "woodpigeon", name: "Woodpigeon", sci: "Columba palumbus", family: "Columbidae (pigeons and doves)", group: "Pigeons" },
  { slug: "carrion-crow", name: "Carrion crow", sci: "Corvus corone", family: "Corvidae (crows)", group: "Corvids" },
  { slug: "magpie", name: "Magpie", sci: "Pica pica", family: "Corvidae (crows)", group: "Corvids" },
  { slug: "kestrel", name: "Kestrel", sci: "Falco tinnunculus", family: "Falconidae (falcons)", group: "Birds of prey" },
  { slug: "peregrine", name: "Peregrine", sci: "Falco peregrinus", family: "Falconidae (falcons)", group: "Birds of prey" },
  { slug: "buzzard", name: "Buzzard", sci: "Buteo buteo", family: "Accipitridae (hawks, kites and eagles)", group: "Birds of prey" },
  { slug: "red-kite", name: "Red kite", sci: "Milvus milvus", family: "Accipitridae (hawks, kites and eagles)", group: "Birds of prey" },
  { slug: "barn-owl", name: "Barn owl", sci: "Tyto alba", family: "Tytonidae (barn owls)", group: "Owls" },
  { slug: "tawny-owl", name: "Tawny owl", sci: "Strix aluco", family: "Strigidae (typical owls)", group: "Owls" },
  { slug: "great-spotted-woodpecker", name: "Great spotted woodpecker", sci: "Dendrocopos major", family: "Picidae (woodpeckers)", group: "Woodland birds" },
  { slug: "kingfisher", name: "Common kingfisher", sci: "Alcedo atthis", family: "Alcedinidae (kingfishers)", group: "Freshwater birds" },
  { slug: "grey-heron", name: "Grey heron", sci: "Ardea cinerea", family: "Ardeidae (herons)", group: "Freshwater birds" },
  { slug: "mute-swan", name: "Mute swan", sci: "Cygnus olor", family: "Anatidae (ducks, geese and swans)", group: "Waterfowl" },
  { slug: "mallard", name: "Mallard", sci: "Anas platyrhynchos", family: "Anatidae (ducks, geese and swans)", group: "Waterfowl" },
  { slug: "lapwing", name: "Lapwing", sci: "Vanellus vanellus", family: "Charadriidae (plovers)", group: "Waders" },
  { slug: "puffin", name: "Puffin", sci: "Fratercula arctica", family: "Alcidae (auks)", group: "Seabirds" },
  { slug: "swift", name: "Swift", sci: "Apus apus", family: "Apodidae (swifts)", group: "Aerial birds" },
  { slug: "swallow", name: "Swallow", sci: "Hirundo rustica", family: "Hirundinidae (swallows and martins)", group: "Aerial birds" },
];

export interface BioPhoto {
  src: string; width: number; height: number; caption: string;
  file: string; source: string; artist: string; licence: string; licenceUrl: string;
}
export const birdPhotos = photos as Record<string, BioPhoto[]>;

const mods = import.meta.glob<{ default: BirdContent }>("./species/*.ts", { eager: true });
export const birdContent: Record<string, BirdContent> = Object.fromEntries(
  Object.values(mods).map((m) => [m.default.slug, m.default]),
);

/** All references a bird page can cite. */
const rspbSlugs: Record<string, string> = { peregrine: "peregrine-falcon" };
const allSpeciesRefs: Record<string, Ref> = Object.assign({}, ...birdList.map((x) => speciesRefs(x.slug, x.name, rspbSlugs[x.slug] ?? x.slug)));
export function refsFor(b: BirdContent): Record<string, Ref> {
  return { ...refLibrary, ...allSpeciesRefs, ...speciesRefs(b.slug, b.name, b.rspbSlug ?? rspbSlugs[b.slug] ?? b.slug), ...(b.extraRefs ?? {}) };
}

export const withBase = (path: string) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const full = base + path;
  const m = full.match(/^([^?#]*)(.*)$/);
  const p = m ? m[1] : full;
  if (p === "" || p.endsWith("/") || /\.[A-Za-z0-9]+$/.test(p.split("/").pop() ?? "")) return full;
  return p + "/" + (m ? m[2] : "");
};

import btoFacts from "./btoFacts.json";
type BtoFacts = Record<string, Record<string, string | null>>;
/** Quick-facts rows built straight from the BTO BirdFacts page data for this species. */
export function autoFacts(slug: string): [string, string, string][] {
  const f = (btoFacts as BtoFacts)[slug] ?? {};
  const k = "bto-" + slug;
  const rows: [string, string, string][] = [];
  const add = (label: string, v: string | null | undefined) => { if (v) rows.push([label, v, k]); };
  const avg = (v: string | null | undefined) => (v ? v.replace(/±[\d.]+/, "").replace(/, N=\d+/, "").replace(/\(/, "(range ") : v);
  add("Average weight", avg(f.weight));
  add("UK population", f.popUK);
  add("UK trend", f.popChange ? f.popChange.replace(/^(\d)/, "+$1") : null);
  add("Clutch size", f.clutch);
  add("Incubation", f.incubation ? f.incubation + (f.incBy ? ", by " + f.incBy.toLowerCase().replace("occ.", "occasionally") : "") : null);
  add("Chicks", f.chick);
  add("Fledging", f.fledging ? f.fledging + " after hatching" : null);
  add("Typical lifespan", f.lifespan);
  add("Oldest ringed bird", f.maxAge);
  return rows;
}

import statusJson from "./status.json";
export interface BirdStatus { iucnUrl: string; iucn: string; bocc: "Red" | "Amber" | "Green" }
export const birdStatus = statusJson as Record<string, BirdStatus>;

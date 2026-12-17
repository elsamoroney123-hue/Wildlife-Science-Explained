/** Margin artwork per post, so each page frames the animal it is about. */
export type MarginTheme = "woodland" | "reef" | "nz" | "kite" | "tit" | "wetland" | "lapwing" | "fox" | "eco-woodland" | "eco-grassland" | "eco-bog" | "eco-marine" | "mam-riverbank" | "mam-open" | "mam-hedgehog" | "nz-plants" | "dogs";

interface Art {
  src: string;
  width: number;
  height: number;
}

interface ThemeArt {
  topLeft: Art;
  topRight: Art;
  bottom: Art;
  /** Widest the bottom strip may be, in rem. */
  bottomMax: number;
  /** Scales the top-right picture in the narrow-screen band (wide landscape art needs more room). */
  birdScale: number;
  label: string;
}

const woodlandTl: Art = { src: "/art-top-left.webp", width: 460, height: 726 };
const woodlandBottom: Art = { src: "/art-bottom-wildlife.webp", width: 1200, height: 384 };

export const marginThemes: Record<MarginTheme, ThemeArt> = {
  dogs: {
    topLeft: woodlandTl,
    topRight: { src: "/art-dog-tr.webp", width: 520, height: 314 },
    bottom: woodlandBottom,
    bottomMax: 68,
    birdScale: 1.3,
    label: "Canine Conservation Research: ferns and oak, an original watercolour of a springer spaniel detection dog sniffing in bracken, woodland floor",
  },
  woodland: {
    topLeft: woodlandTl,
    topRight: { src: "/art-right-bird.webp", width: 480, height: 466 },
    bottom: woodlandBottom,
    bottomMax: 68,
    birdScale: 1,
    label: "Oxfordshire woodland: ferns and oak, European robin, hedgehog and fox",
  },
  reef: {
    topLeft: { src: "/art-reef-tl.webp", width: 460, height: 474 },
    topRight: { src: "/art-reef-tr.webp", width: 520, height: 305 },
    bottom: { src: "/art-reef-bottom.webp", width: 1200, height: 373 },
    bottomMax: 62,
    birdScale: 1.3,
    label: "Coral reef: seaweed, coral and shell, peacock mantis shrimp, reef floor",
  },
  nz: {
    topLeft: { src: "/art-nz-tl.webp", width: 460, height: 495 },
    topRight: { src: "/art-nz-tr.webp", width: 480, height: 357 },
    bottom: { src: "/art-nz-bottom.webp", width: 1200, height: 493 },
    bottomMax: 54,
    birdScale: 1.15,
    label: "Chatham Islands: silver fern and scrub, black robin, coastal ferns and tussock",
  },
  kite: {
    topLeft: woodlandTl,
    topRight: { src: "/art-kite-tr.webp", width: 500, height: 443 },
    bottom: woodlandBottom,
    bottomMax: 68,
    birdScale: 1.1,
    label: "Oxfordshire: oak and fern, soaring red kite, woodland floor",
  },
  wetland: {
    topLeft: { src: "/art-starling-tl.webp", width: 460, height: 688 },
    topRight: { src: "/art-starling-tr.webp", width: 480, height: 472 },
    bottom: { src: "/art-starling-bottom.webp", width: 1200, height: 443 },
    bottomMax: 62,
    birdScale: 1,
    label: "Otmoor wetland: reeds and bulrushes, starling in winter plumage, reedbed at dusk",
  },
  lapwing: {
    topLeft: { src: "/art-lapwing-tl.webp", width: 440, height: 865 },
    topRight: { src: "/art-lapwing-tr.webp", width: 440, height: 544 },
    bottom: { src: "/art-lapwing-bottom.webp", width: 1200, height: 285 },
    bottomMax: 58,
    birdScale: 1,
    label: "Otmoor wet grassland: rushes, sedge and meadow flowers, a northern lapwing, a scrape with lapwings and a chick",
  },
  fox: {
    topLeft: woodlandTl,
    topRight: { src: "/art-right-bird.webp", width: 480, height: 466 },
    bottom: { src: "/art-fox-roots.webp", width: 1280, height: 693 },
    bottomMax: 60,
    birdScale: 1,
    label: "Homepage: brown ink fox on a rock and sweeping tree roots",
  },
  tit: {
    topLeft: woodlandTl,
    topRight: { src: "/art-tit-tr.webp", width: 480, height: 470 },
    bottom: woodlandBottom,
    bottomMax: 68,
    birdScale: 1,
    label: "Wytham Woods: oak and fern, great tit with caterpillar, woodland floor",
  },

  // Ecology posts: plant-only art (crops and mirrors of the existing plates; no robin, no unrelated animals).
  "eco-woodland": {
    topLeft: woodlandTl,
    topRight: { src: "/art-tree-l-top.webp", width: 420, height: 457 },
    bottom: { src: "/art-eco-roots-bottom.webp", width: 720, height: 378 },
    bottomMax: 40,
    birdScale: 1,
    label: "Woodland ecology: fern, oak leaves and fungi, oak sprig with acorns, tree roots",
  },
  "eco-grassland": {
    topLeft: woodlandTl,
    topRight: { src: "/art-tree-l-top.webp", width: 420, height: 457 },
    bottom: { src: "/art-eco-tussock-bottom.webp", width: 805, height: 278 },
    bottomMax: 46,
    birdScale: 1,
    label: "Grassland and meadow ecology: fern and oak sprigs, tussock grasses and low scrub",
  },
  "eco-bog": {
    topLeft: { src: "/art-starling-tl.webp", width: 460, height: 688 },
    topRight: { src: "/art-eco-reeds-tr.webp", width: 460, height: 688 },
    bottom: { src: "/art-eco-tussock-bottom.webp", width: 805, height: 278 },
    bottomMax: 46,
    birdScale: 1,
    label: "Peatland ecology: reeds and bulrushes, moorland tussocks",
  },
  "eco-marine": {
    topLeft: { src: "/art-reef-tl.webp", width: 460, height: 474 },
    topRight: { src: "/art-eco-seaweed-tr.webp", width: 460, height: 474 },
    bottom: { src: "/art-eco-seagrass-bottom.webp", width: 188, height: 340 },
    bottomMax: 14,
    birdScale: 1.1,
    label: "Coastal and marine ecology: seaweed fronds, seagrass clump",
  },
  // Mammals posts: plant-only art, plus the hedgehog-and-fox woodland strip on the hedgehog post. No robin, no birds, no marine art.
  "mam-riverbank": {
    topLeft: { src: "/art-starling-tl.webp", width: 460, height: 688 },
    topRight: { src: "/art-eco-reeds-tr.webp", width: 460, height: 688 },
    bottom: { src: "/art-eco-tussock-bottom.webp", width: 805, height: 278 },
    bottomMax: 46,
    birdScale: 1,
    label: "Riverbank mammals: reeds and bulrushes, bankside tussocks",
  },
  "mam-open": {
    topLeft: { src: "/art-starling-tl.webp", width: 460, height: 688 },
    topRight: { src: "/art-eco-reeds-tr.webp", width: 460, height: 688 },
    bottom: { src: "/art-eco-tussock-bottom.webp", width: 805, height: 278 },
    bottomMax: 46,
    birdScale: 1,
    label: "Open-country mammals: tall grasses and tussocks",
  },
  "mam-hedgehog": {
    topLeft: woodlandTl,
    topRight: { src: "/art-tree-l-top.webp", width: 420, height: 457 },
    bottom: woodlandBottom,
    bottomMax: 68,
    birdScale: 1,
    label: "Hedgehogs: fern and oak sprigs, woodland floor with hedgehog and fox",
  },
  // Kākāpō post (Batch 8): New Zealand plant-only art (silver fern, coastal ferns and tussock). No robin, no birds.
  "nz-plants": {
    topLeft: { src: "/art-nz-tl.webp", width: 460, height: 495 },
    topRight: { src: "/art-nz-fern-tr.webp", width: 460, height: 495 },
    bottom: { src: "/art-nz-bottom.webp", width: 1200, height: 493 },
    bottomMax: 54,
    birdScale: 1,
    label: "New Zealand islands: silver fern and scrub, coastal ferns and tussock",
  },
};

/** Posts with their own animal. Everything else uses the Oxfordshire woodland set. */
export const postThemes: Record<string, MarginTheme> = {
  "peacock-mantis-shrimp-coral-reef-food-web": "reef",
  "chatham-island-black-robin-recovery": "nz",
  "why-red-kites-rule-the-oxfordshire-sky": "kite",
  "wytham-woods-great-tits-and-climate": "tit",
  "otmoor-starling-murmuration": "wetland",
  "otmoor-lapwing-wet-grassland": "lapwing",
  "english-oak-ancient-woodland": "eco-woodland",
  "wytham-woods-living-laboratory": "eco-woodland",
  "hedgerows-wildlife-corridors": "eco-woodland",
  "mycorrhizal-fungi-forest-networks": "eco-woodland",
  "oxfordshire-chalk-grassland-orchids": "eco-grassland",
  "snakes-head-fritillary-floodplain-meadows": "eco-grassland",
  "peatlands-sphagnum-carbon": "eco-bog",
  "mangrove-forests-blue-carbon": "eco-marine",
  "seagrass-meadows-blue-carbon": "eco-marine",
  "giant-kelp-forests-trophic-cascades": "eco-marine",
  "water-vole-decline-and-recovery": "mam-riverbank",
  "eurasian-otter-return-oxfordshire": "mam-riverbank",
  "hazel-dormouse-woods-and-hedgerows": "eco-woodland",
  "hedgehogs-rural-decline-urban-hope": "mam-hedgehog",
  "badgers-wytham-woods-social-lives": "eco-woodland",
  "snow-leopard-mountain-ghost": "mam-open",
  "sunda-pangolin-trafficking-detection-dogs": "eco-woodland",
  "african-wild-dogs-sneeze-voting": "mam-open",
  "giant-anteater-cerrado-threats": "mam-open",
  "black-footed-ferret-back-from-18": "mam-open",
  // Plants and habitats posts (Batch 3): plant-only art (fern, oak, roots, tussocks, reeds). No robin, no birds, no marine art.
  "english-bluebell-ancient-woodland": "eco-woodland",
  "bee-orchid-chalk-grassland": "eco-grassland",
  "european-yew-churchyard-ancients": "eco-woodland",
  "wild-garlic-ramsons-spring-woodland": "eco-woodland",
  "cothill-fen-alkaline-fen": "eco-bog",
  "venus-flytrap-carolina-bogs": "eco-bog",
  "coast-redwood-fog-forest": "eco-woodland",
  "baobabs-africa-madagascar": "eco-grassland",
  "corpse-flower-titan-arum": "eco-woodland",
  "welwitschia-namib-living-fossil": "eco-grassland",
  // Insects posts (Batch 4): plant-only art (fern, oak, roots, tussocks, reeds). No robin, no birds, no marine art.
  "stag-beetle-deadwood-giant": "eco-woodland",
  "purple-emperor-canopy-butterfly": "eco-woodland",
  "brown-hairstreak-blackthorn-hedges": "eco-woodland",
  "buff-tailed-bumblebee-winter-worker": "eco-grassland",
  "emperor-dragonfly-pond-hunter": "eco-bog",
  "monarch-butterfly-migration-milkweed": "eco-grassland",
  "leafcutter-ants-fungus-farmers": "eco-woodland",
  "orchid-mantis-flower-mimic": "eco-woodland",
  "bombardier-beetle-boiling-spray": "eco-grassland",
  "wetapunga-giant-weta-hauturu": "eco-woodland",
  // Amphibians and reptiles posts (Batch 5): plant-only art (reeds, tussocks, oak, fern, roots). No robin, no birds, no marine art.
  "great-crested-newt-pond-networks": "eco-bog",
  "common-toad-spring-migration": "eco-woodland",
  "barred-grass-snake-wetland-hunter": "eco-bog",
  "slow-worm-legless-lizard": "eco-grassland",
  "common-frog-spawn-and-spring": "eco-bog",
  "axolotl-xochimilco-regeneration": "eco-bog",
  "komodo-dragon-venom-islands": "eco-grassland",
  "tuatara-living-fossil": "eco-woodland",
  "golden-poison-frog-batrachotoxin": "eco-woodland",
  "gharial-river-specialist": "eco-bog",
  // Fish posts (Batch 6): reeds/bulrush and seaweed/seagrass plant-only art. No robin, no birds.
  "european-eel-sargasso-migration": "eco-bog",
  "northern-pike-freshwater-ambush": "eco-bog",
  "brown-trout-chalk-stream-gravels": "eco-bog",
  "bullhead-millers-thumb-riverbed": "eco-bog",
  "barbel-thames-fast-water": "eco-bog",
  "coelacanth-living-lobe-fin": "eco-marine",
  "archerfish-water-jet-sharpshooter": "eco-bog",
  "mudskipper-fish-out-of-water": "eco-bog",
  "electric-eel-860-volts": "eco-bog",
  "mekong-giant-catfish-river-giant": "eco-bog",
  // Marine life posts (Batch 7): seaweed/seagrass plant-only art. No robin, no birds.
  "basking-shark-gentle-giant": "eco-marine",
  "humpback-whale-song-culture": "eco-marine",
  "vaquita-rarest-porpoise": "eco-marine",
  "green-sea-turtle-magnetic-homing": "eco-marine",
  "mimic-octopus-master-of-disguise": "eco-marine",
  "coral-reefs-bleaching-symbiosis": "eco-marine",
  "sea-otter-kelp-keystone": "eco-marine",
  "chambered-nautilus-living-shell": "eco-marine",
  "giant-pacific-octopus-blue-blood": "eco-marine",
  // Birds and Places posts (Batch 8): plant-only art (tussock grassland, reeds, woodland, seaweed, NZ ferns). No robin, no birds.
  "barn-owl-silent-hunter": "eco-grassland",
  // New garden bird posts (17 Dec 2026): no robin art.
  "green-woodpecker-garden-yaffle": "eco-woodland",
  "long-tailed-tit-family-flocks": "tit",
  "kakapo-flightless-night-parrot": "nz-plants",
  "port-meadow-ancient-floodplain": "eco-bog",
  "danum-valley-kinabatangan-borneo": "eco-woodland",
  "galapagos-islands-marine-reserve": "eco-marine",
};

export function themeForPost(slug: string): MarginTheme {
  return postThemes[slug] ?? "woodland";
}

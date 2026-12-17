/**
 * Lookalike pairs. Photos: Wikimedia Commons, CC BY / CC BY-SA only (licence read from the Commons API,
 * 17 Dec 2026), none used anywhere else on the site. Every "how to tell" tick comes from the linked sources.
 */
export interface LookPhoto { src: string; width: number; height: number; alt: string; caption: string; artist: string; licence: string; licenceUrl: string; source: string }
export interface LookSide { name: string; sci: string; photo: LookPhoto; ticks: string[] }
export interface LookPair { id: string; title: string; intro: string; a: LookSide; b: LookSide; tip: string; sources: { label: string; url: string }[] }

const P: Record<string, LookPhoto> = {
  "blue": {
    "src": "/lookalikes/blue-tit.jpg",
    "width": 1200,
    "height": 900,
    "alt": "A blue tit with a blue cap, white face and yellow chest perched on the rim of a green bird bath",
    "caption": "Blue tit on a bird bath, Rinteln, Germany",
    "artist": "Kathy Büscher",
    "licence": "CC BY 2.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Blaumeise_(20)_(34177177294).jpg"
  },
  "great": {
    "src": "/lookalikes/great-tit.jpg",
    "width": 1200,
    "height": 800,
    "alt": "A great tit with a glossy black head, white cheeks and yellow breast perched on a branch",
    "caption": "Great tit in Pfyn-Finges, Switzerland",
    "artist": "Giles Laurent",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:034_Great_tit_in_Pfyn-Finges_Photo_by_Giles_Laurent.jpg"
  },
  "frog": {
    "src": "/lookalikes/common-frog.jpg",
    "width": 1200,
    "height": 797,
    "alt": "A brown common frog with smooth skin and a dark patch behind the eye sitting on dead leaves",
    "caption": "Female common frog, Saxony, Germany",
    "artist": "Andreas Eichler",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:2014.07.17.-30-Zadlitzgraben_Pressel--Grasfrosch-Weibchen.jpg"
  },
  "toad": {
    "src": "/lookalikes/common-toad.jpg",
    "width": 1200,
    "height": 728,
    "alt": "A warty olive-brown common toad with copper eyes, side view",
    "caption": "Common toad in profile",
    "artist": "Kruczy89",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:A_Bufo_Bufo.jpg"
  },
  "grass": {
    "src": "/lookalikes/grass-snake.jpg",
    "width": 1200,
    "height": 800,
    "alt": "Close-up of a barred grass snake head showing the yellow and black collar and round pupil",
    "caption": "Barred grass snake head, Oostbroek, Netherlands",
    "artist": "Stijn99",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Barred_grass_snake_(Natrix_helvetica).jpg"
  },
  "adder": {
    "src": "/lookalikes/adder.jpg",
    "width": 1200,
    "height": 799,
    "alt": "A coiled adder with a dark zig-zag down its back lying in dry grass",
    "caption": "Common adder coiled in the sun",
    "artist": "Benny Trapp",
    "licence": "CC BY 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Benny_Trapp_Vipera_berus.jpg"
  },
  "kite": {
    "src": "/lookalikes/red-kite.jpg",
    "width": 1200,
    "height": 800,
    "alt": "A red kite flying overhead showing its rufous forked tail and white wing patches",
    "caption": "Red kite in flight, Schaffhausen, Switzerland",
    "artist": "Hansueli Krapf  This",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:2011-04-17_14-16-09_Switzerland_Kanton_Schaffhausen_Gennersbrunn_2.jpg"
  },
  "buzz": {
    "src": "/lookalikes/common-buzzard.jpg",
    "width": 600,
    "height": 400,
    "alt": "A pale common buzzard soaring with broad fingered wings and a short fanned tail",
    "caption": "Common buzzard in flight, Lower Saxony, Germany (cropped)",
    "artist": "Losch",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:20111012_Mäusebussard_(Buteo_Buteo)_IMG_1484.jpg"
  }
};

export const lookalikePairs: LookPair[] = [
  {
    id: "tits",
    title: "Blue tit or great tit?",
    intro: "Both are yellow-breasted garden tits that visit feeders all year, often together in winter flocks.",
    a: {
      name: "Blue tit", sci: "Cyanistes caeruleus", photo: P.blue,
      ticks: [
        "Blue-green cap and blue wings",
        "White face with a thin black eye stripe",
        "Very short, thin black beak",
        "Very small: about 12 cm",
      ],
    },
    b: {
      name: "Great tit", sci: "Parus major", photo: P.great,
      ticks: [
        "Glossy black head with bright white cheeks",
        "Black stripe down the middle of a yellow tummy",
        "No blue anywhere, and a green back",
        "Larger: the UK's biggest tit, with a two-note song",
      ],
    },
    tip: "Quick check: blue cap = blue tit; black head and a black 'tie' = great tit.",
    sources: [
      { label: "RSPB: Blue tit", url: "https://www.rspb.org.uk/birds-and-wildlife/blue-tit" },
      { label: "RSPB: Great tit", url: "https://www.rspb.org.uk/birds-and-wildlife/great-tit" },
    ],
  },
  {
    id: "frog-toad",
    title: "Common frog or common toad?",
    intro: "Both turn up in garden ponds in late winter and spring, and both can be brown.",
    a: {
      name: "Common frog", sci: "Rana temporaria", photo: P.frog,
      ticks: [
        "Smooth, moist-looking skin",
        "Dark 'mask' patch behind the eye",
        "Long back legs with dark bands",
        "Hops and jumps",
        "Spawn laid in big jelly clumps",
      ],
    },
    b: {
      name: "Common toad", sci: "Bufo bufo", photo: P.toad,
      ticks: [
        "Olive-brown, warty skin",
        "Copper-coloured eyes",
        "Short back legs",
        "Walks rather than hops",
        "Spawn laid in long strings, two rows of eggs per string",
      ],
    },
    tip: "Quick check: smooth and hopping = frog; warty and walking = toad. Spawn clumps vs spawn strings tells you even when the adults have gone.",
    sources: [
      { label: "The Wildlife Trusts: Common frog", url: "https://www.wildlifetrusts.org/wildlife-explorer/amphibians/common-frog" },
      { label: "The Wildlife Trusts: Common toad", url: "https://www.wildlifetrusts.org/wildlife-explorer/amphibians/common-toad" },
    ],
  },
  {
    id: "snakes",
    title: "Grass snake or adder?",
    intro: "Britain's two most widespread snakes both bask in the sun on heaths, meadows and wetland edges.",
    a: {
      name: "Grass snake (barred grass snake)", sci: "Natrix helvetica", photo: P.grass,
      ticks: [
        "Usually greenish",
        "Yellow and black collar behind the head",
        "Dark bars down the sides and a pale belly",
        "Harmless: it hisses or plays dead rather than bites",
      ],
    },
    b: {
      name: "Adder", sci: "Vipera berus", photo: P.adder,
      ticks: [
        "Greyish (males) or light reddish-brown (females)",
        "Dark, very distinct zig-zag down the back",
        "Red eye",
        "The UK's only venomous snake: watch from a distance and never pick one up",
      ],
    },
    tip: "Quick check: yellow collar = grass snake; zig-zag back = adder. If you are not sure, treat it as an adder and leave it alone.",
    sources: [
      { label: "The Wildlife Trusts: Grass snake", url: "https://www.wildlifetrusts.org/wildlife-explorer/reptiles/grass-snake" },
      { label: "The Wildlife Trusts: Adder", url: "https://www.wildlifetrusts.org/wildlife-explorer/reptiles/adder" },
    ],
  },
  {
    id: "raptors",
    title: "Red kite or common buzzard?",
    intro: "Over Oxfordshire these are the two big birds of prey you are most likely to see soaring overhead.",
    a: {
      name: "Red kite", sci: "Milvus milvus", photo: P.kite,
      ticks: [
        "Long, deeply forked tail",
        "Angular wings with white patches underneath and dark fingered tips",
        "Reddish-brown body with a pale grey head",
        "Soars with wings held flat or slightly downcurved",
      ],
    },
    b: {
      name: "Common buzzard", sci: "Buteo buteo", photo: P.buzz,
      ticks: [
        "Short tail, often fanned, with no fork",
        "Broad, rounded wings with dark tips and a dark trailing edge",
        "Very variable: from all dark brown to quite pale",
        "Soars with wings raised in a shallow 'V' and calls with a cat-like mew",
      ],
    },
    tip: "Quick check: look at the tail. Forked = red kite; rounded fan = buzzard.",
    sources: [
      { label: "RSPB: Red kite", url: "https://www.rspb.org.uk/birds-and-wildlife/red-kite" },
      { label: "RSPB: Buzzard", url: "https://www.rspb.org.uk/birds-and-wildlife/buzzard" },
    ],
  },
];

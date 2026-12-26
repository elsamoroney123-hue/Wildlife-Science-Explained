export interface SpeciesWeek {
  id: string;
  name: string;
  sci: string;
  photo: string;
  alt: string;
  artist: string;
  licence: string;
  licenceUrl: string;
  source: string;
  facts: [string, string, string];
}

export const speciesOfWeek: SpeciesWeek[] = [
  {
    id: "fuligo",
    name: "Dog vomit slime mould",
    sci: "Fuligo septica",
    photo: "/species-week/fuligo.webp",
    alt: "A bright yellow, spongy cushion of dog vomit slime mould on tree bark",
    artist: "Norbert Nagel",
    licence: "CC BY-SA 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source: "https://commons.wikimedia.org/wiki/File:Fuligo_septica_-_Gelbe_Lohbl%C3%BCte_-_Hexenbutter_-_02.jpg",
    facts: [
      "Fuligo septica is a slime mould, not a fungus. It belongs to the amoebozoans.",
      "The yellow cushion is a plasmodium: a single giant cell with many nuclei that can creep over bark and woodchip.",
      "When it is ready to reproduce it dries into a crust and releases spores, often after rain.",
    ],
  },
  {
    id: "tardigrade",
    name: "Tardigrade",
    sci: "Milnesium tardigradum",
    photo: "/species-week/tardigrade.webp",
    alt: "Scanning electron micrograph of the tardigrade Milnesium tardigradum",
    artist: "Schokraie E, Warnken U, Hotz-Wagenblatt A, Grohme MA, Hengherr S, et al. (2012)",
    licence: "CC BY 2.5",
    licenceUrl: "https://creativecommons.org/licenses/by/2.5",
    source: "https://commons.wikimedia.org/wiki/File:SEM_image_of_Milnesium_tardigradum_in_active_state_-_journal.pone.0045682.g001-2.png",
    facts: [
      "Tardigrades, or water bears, are microscopic animals with eight legs and clawed feet.",
      "Many species can enter cryptobiosis, drying out and surviving extremes that would kill most animals.",
      "Milnesium tardigradum lives in moss, lichen and soil films, where it hunts other microscopic animals.",
    ],
  },
  {
    id: "pinnularia",
    name: "Diatom",
    sci: "Pinnularia viridis",
    photo: "/species-week/pinnularia.webp",
    alt: "Light micrograph of the diatom Pinnularia viridis, a long golden cell with a glassy wall",
    artist: "Detlef Kramer",
    licence: "CC BY-SA 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    source: "https://commons.wikimedia.org/wiki/File:Pinnularia_viridis_kramer_1.jpg",
    facts: [
      "Diatoms are single-celled algae that build a glass-like silica wall called a frustule.",
      "Pinnularia viridis is a large freshwater diatom, often found in ponds, ditches and wet moss.",
      "Diatoms produce a large share of the oxygen in aquatic habitats and leave fossils used to reconstruct past environments.",
    ],
  },
  {
    id: "otter",
    name: "Eurasian otter",
    sci: "Lutra lutra",
    photo: "/species-week/otter.webp",
    alt: "A Eurasian otter swimming, head and back above the water",
    artist: "Bouke ten Cate",
    licence: "CC BY 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Otter_-_Eurasian_otter_-_Lutra_lutra.jpg",
    facts: [
      "Otters returned to many English rivers after pollution controls and legal protection.",
      "They mark territories with spraint: droppings packed with fish bones, often left on rocks and ledges.",
      "An otter's fur traps air, and its ears and nostrils close when it dives.",
    ],
  },
  {
    id: "barn-owl",
    name: "Barn owl",
    sci: "Tyto alba",
    photo: "/species-week/barn-owl.webp",
    alt: "A barn owl in flight, pale heart-shaped face turned towards the camera",
    artist: "Luc Viatour",
    licence: "CC BY-SA 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source: "https://commons.wikimedia.org/wiki/File:Tyto_alba_1_Luc_Viatour.jpg",
    facts: [
      "The heart-shaped facial disc funnels sound to the ears, so a barn owl can hunt by hearing alone.",
      "Soft, fringed flight feathers make the wingbeats almost silent.",
      "Barn owls swallow small mammals whole and later cough up pellets of fur and bone.",
    ],
  },
  {
    id: "newt",
    name: "Great crested newt",
    sci: "Triturus cristatus",
    photo: "/species-week/newt.webp",
    alt: "A male great crested newt with a jagged crest along its back",
    artist: "Christian Fischer",
    licence: "CC BY-SA 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source: "https://commons.wikimedia.org/wiki/File:TriturusCristatus.jpg",
    facts: [
      "This is Britain's largest newt. Breeding males grow a jagged crest along the back and tail.",
      "Great crested newts spend much of the year on land, hiding in soil, log piles and mammal burrows.",
      "They are protected: ponds and surrounding habitat cannot be disturbed without a licence.",
    ],
  },
  {
    id: "hedgehog",
    name: "European hedgehog",
    sci: "Erinaceus europaeus",
    photo: "/species-week/hedgehog.webp",
    alt: "A young European hedgehog walking through vegetation",
    artist: "Michael Gäbler",
    licence: "CC BY-SA 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source: "https://commons.wikimedia.org/wiki/File:Erinaceus_europaeus_(Linnaeus,_1758).jpg",
    facts: [
      "A hedgehog's spines are modified hairs. When threatened it rolls into a ball.",
      "Hedgehogs eat beetles, caterpillars, worms and other invertebrates, mostly at night.",
      "UK hedgehog numbers have fallen sharply in the countryside; gardens with holes in fences can still help them move.",
    ],
  },
  {
    id: "badger",
    name: "European badger",
    sci: "Meles meles",
    photo: "/species-week/badger.webp",
    alt: "A European badger with a black-and-white striped face",
    artist: "caroline legg",
    licence: "CC BY 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by/2.0",
    source: "https://commons.wikimedia.org/wiki/File:European_Badger_-_Meles_meles_(51212303460).jpg",
    facts: [
      "Badgers live in social groups and dig large setts with several entrances.",
      "Earthworms are a favourite food, but badgers also eat fruit, cereals and small animals.",
      "Badgers and their setts are protected by law in Britain.",
    ],
  },
  {
    id: "dormouse",
    name: "Hazel dormouse",
    sci: "Muscardinus avellanarius",
    photo: "/species-week/dormouse.webp",
    alt: "A hazel dormouse with golden fur and a furry tail, sitting on a branch",
    artist: "Danielle Schwarz",
    licence: "CC BY-SA 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source: "https://commons.wikimedia.org/wiki/File:Haselmaus.jpg",
    facts: [
      "Hazel dormice are nocturnal and spend most of their lives in trees and shrubs.",
      "They hibernate through winter, often in a nest on or near the ground.",
      "A hazelnut with a smooth round hole and tooth marks at an angle is a classic dormouse feeding sign.",
    ],
  },
  {
    id: "water-vole",
    name: "Water vole",
    sci: "Arvicola amphibius",
    photo: "/species-week/water-vole.webp",
    alt: "A water vole sitting among riverside vegetation in Oxfordshire",
    artist: "Sam Thomas",
    licence: "CC BY 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by/2.0",
    source: "https://commons.wikimedia.org/wiki/File:European_water_vole_(Arvicola_amphibius)_Oxfordshire_(52260803059).jpg",
    facts: [
      "Water voles live in burrows in river and ditch banks and feed on waterside plants.",
      "They were once common, then declined sharply, partly because of habitat loss and American mink.",
      "Listen for a 'plop' as a vole dives, and look for neat lawns of chopped vegetation by burrow entrances.",
    ],
  },
  {
    id: "slow-worm",
    name: "Slow worm",
    sci: "Anguis fragilis",
    photo: "/species-week/slow-worm.webp",
    alt: "A common slow worm, a legless lizard, lying on the ground",
    artist: "Petar Milošević",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Common_slowworm_(Anguis_fragilis).jpg",
    facts: [
      "A slow worm is a legless lizard, not a snake. It has eyelids and can blink.",
      "Slow worms bask under warm stones, tins and compost heaps, and eat slugs and other invertebrates.",
      "If grabbed, a slow worm can shed its tail, which is why the Latin name means fragile.",
    ],
  },
  {
    id: "jay",
    name: "Eurasian jay",
    sci: "Garrulus glandarius",
    photo: "/field-signs/jay-feathers.webp",
    alt: "Eurasian jay wing feathers with a bright blue barred panel",
    artist: "Michael Gäbler",
    licence: "CC BY 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by/3.0",
    source: "https://commons.wikimedia.org/wiki/File:Pennaceous_feathers_by_Garrulus_glandarius.jpg",
    facts: [
      "Jays bury thousands of acorns each autumn and recover many of them later.",
      "Forgotten acorns can grow into oak trees, so jays help woods spread.",
      "The blue wing panel, barred with black, is the easiest feather to recognise on a woodland path.",
    ],
  },
];

/** ISO week number, used so the spotlight changes once a week and is the same for every visitor. */
export function isoWeek(date = new Date()): { year: number; week: number } {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return { year: d.getUTCFullYear(), week };
}

export function speciesForWeek(date = new Date()): SpeciesWeek {
  const { year, week } = isoWeek(date);
  const idx = (year * 53 + week) % speciesOfWeek.length;
  return speciesOfWeek[idx];
}

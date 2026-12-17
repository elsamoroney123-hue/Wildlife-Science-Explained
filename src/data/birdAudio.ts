/**
 * Bird calls and songs for the birdsong player and the Study tab's "Guess the call" quiz.
 * Every file is a Wikimedia Commons recording whose licence was read from the Commons API (extmetadata
 * LicenseShortName) on 17 Dec 2026: CC BY or CC BY-SA only, never NC or ND. Files are saved locally in
 * public/audio/birds/ (re-encoded to mono MP3, trimmed to 30 seconds at most, so they load fast on phones).
 */
export interface BirdCall {
  id: string;
  name: string;
  sci: string;
  type: string;
  where: string;
  src: string;
  seconds: number;
  artist: string;
  licence: string;
  licenceUrl: string;
  source: string;
  file: string;
}

/** Keyed by scientific name, so Field ID cards can match a call to the species on the card. */
export const birdCalls: Record<string, BirdCall> = {
  "Picus viridis": { id: "green-woodpecker", name: "Green woodpecker", sci: "Picus viridis", type: "Call", where: "Frogn, Norway", src: "/audio/birds/green-woodpecker.mp3", seconds: 19, artist: "Ryan Hodnett", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Green_Woodpecker_(Picus_viridis)_-_Frogn,_Norway_2021-07-05_(01).mp3", file: "File:Green Woodpecker (Picus viridis) - Frogn, Norway 2021-07-05 (01).mp3" },
  "Aegithalos caudatus": { id: "long-tailed-tit", name: "Long-tailed tit", sci: "Aegithalos caudatus", type: "Contact calls", where: "Bergschenhoek, Zuid-Holland, Netherlands", src: "/audio/birds/long-tailed-tit.mp3", seconds: 16, artist: "Jochem verweij (xeno-canto XC512590)", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Aegithalos_caudatus_-_Long-tailed_Tit_XC512590.mp3", file: "File:Aegithalos caudatus - Long-tailed Tit XC512590.mp3" },
  "Milvus milvus": { id: "red-kite", name: "Red kite", sci: "Milvus milvus", type: "Call", where: "Niederried bei Kallnach, Bern, Switzerland", src: "/audio/birds/red-kite.mp3", seconds: 30, artist: "Pascal Christe (xeno-canto XC518958)", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Milvus_milvus_-_Red_Kite_XC518958.mp3", file: "File:Milvus milvus - Red Kite XC518958.mp3" },
  "Tyto alba": { id: "barn-owl", name: "Barn owl", sci: "Tyto alba", type: "Flight call (screech)", where: "Arnhem, Gelderland, Netherlands", src: "/audio/birds/barn-owl.mp3", seconds: 30, artist: "Joost van Bruggen (xeno-canto XC433736)", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Tyto_alba_-_Western_Barn_Owl_XC433736.mp3", file: "File:Tyto alba - Western Barn Owl XC433736.mp3" },
  "Parus major": { id: "great-tit", name: "Great tit", sci: "Parus major", type: "Song, urban dawn", where: "Rosny-sous-Bois, \u00cele-de-France, France", src: "/audio/birds/great-tit.mp3", seconds: 12, artist: "Vincent Ollivier (xeno-canto XC402093)", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Parus_major_-_Great_Tit_XC402093.mp3", file: "File:Parus major - Great Tit XC402093.mp3" },
  "Cyanistes caeruleus": { id: "blue-tit", name: "Blue tit", sci: "Cyanistes caeruleus", type: "Song", where: "SAC \u010ci\u010dov, Slovakia", src: "/audio/birds/blue-tit.mp3", seconds: 10, artist: "Alexander K\u00fcrthy (xeno-canto XC401553)", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Cyanistes_caeruleus_-_Eurasian_Blue_Tit_XC401553.mp3", file: "File:Cyanistes caeruleus - Eurasian Blue Tit XC401553.mp3" },
  "Sturnus vulgaris": { id: "starling", name: "Common starling", sci: "Sturnus vulgaris", type: "Chattering calls of a group", where: "United Kingdom", src: "/audio/birds/starling.mp3", seconds: 30, artist: "The British Library (digital collections)", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Common_Starling_(Sturnus_vulgaris)_(W1CDR0001431_BD8).ogg", file: "File:Common Starling (Sturnus vulgaris) (W1CDR0001431 BD8).ogg" },
  "Vanellus vanellus": { id: "lapwing", name: "Northern lapwing", sci: "Vanellus vanellus", type: "Call", where: "Frensham Great Pond, Surrey, England", src: "/audio/birds/lapwing.mp3", seconds: 30, artist: "The British Library (digital collections)", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Northern_Lapwing_(Vanellus_vanellus)_(W1CDR0001471_BD4).ogg", file: "File:Northern Lapwing (Vanellus vanellus) (W1CDR0001471 BD4).ogg" },
  "Strigops habroptilus": { id: "kakapo", name: "K\u0101k\u0101p\u014d", sci: "Strigops habroptilus", type: "Male \"booming\" call", where: "New Zealand", src: "/audio/birds/kakapo.mp3", seconds: 18, artist: "Mnolf", licence: "CC BY 2.5", licenceUrl: "https://creativecommons.org/licenses/by/2.5", source: "https://commons.wikimedia.org/wiki/File:051226-kakapo-billbooming.ogg", file: "File:051226-kakapo-billbooming.ogg" },
  "Erithacus rubecula": { id: "robin", name: "European robin", sci: "Erithacus rubecula", type: "Song at dusk under a street lamp", where: "Prague, Czech Republic", src: "/audio/birds/robin.mp3", seconds: 6, artist: "Jan Cibulka (xeno-canto XC441752)", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Erithacus_rubecula_-_European_Robin_XC441752.mp3", file: "File:Erithacus rubecula - European Robin XC441752.mp3" },
};

/** Which calls each post plays (in this order). */
export const postCalls: Record<string, string[]> = {
  "why-red-kites-rule-the-oxfordshire-sky": ["Milvus milvus"],
  "barn-owl-silent-hunter": ["Tyto alba"],
  "wytham-woods-great-tits-and-climate": ["Parus major", "Cyanistes caeruleus"],
  "otmoor-lapwing-wet-grassland": ["Vanellus vanellus"],
  "where-to-see-birds-near-oxford-this-winter": ["Vanellus vanellus"],
  "otmoor-starling-murmuration": ["Sturnus vulgaris"],
  "kakapo-flightless-night-parrot": ["Strigops habroptilus"],
  "birds-of-kennington-and-oxfordshire": ["Erithacus rubecula", "Cyanistes caeruleus", "Aegithalos caudatus", "Tyto alba"],
  "green-woodpecker-garden-yaffle": ["Picus viridis"],
  "long-tailed-tit-family-flocks": ["Aegithalos caudatus"],
};

export function callsForPost(slug: string): BirdCall[] {
  return (postCalls[slug] ?? []).map((sci) => birdCalls[sci]).filter((c): c is BirdCall => Boolean(c));
}

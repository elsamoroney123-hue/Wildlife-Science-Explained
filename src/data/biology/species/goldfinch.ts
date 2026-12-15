import type { BirdContent } from "../types";
import * as C from "../common";

const name = "Goldfinch";
const b: BirdContent = {
  slug: "goldfinch", name, sci: "Carduelis carduelis", family: "Fringillidae", familyCommon: "finches", order: "Passeriformes",
  intro: "With its red face and bright yellow wing bars, the goldfinch is a striking, sociable finch found throughout Britain and Ireland on all but the highest ground. Its numbers have risen strongly as it has learned to use garden feeders [[bto-goldfinch]].",
  sections: {
    anatomy: [
      C.anatomyGeneral(name),
      "Goldfinches weigh about 16 g [[bto-goldfinch]]. Their fine beaks can extract seeds from thistles and teasels that other birds cannot reach [[rspb-goldfinch]].",
      C.musclesGeneral,
    ],
    evolution: [C.evoPasserine(name), "Goldfinches are true finches, family Fringillidae, like chaffinches [[rspb-goldfinch]]."],
    feathers: [C.featherGeneral, "Adults have a red face and bright yellow wing bars, and males and females look alike. Newly fledged juveniles lack the red face [[bto-goldfinch]].", C.moultResident(name)],
    feeding: ["Goldfinches mainly eat seeds, especially of thistles, teasels and dandelions, and visit feeders for sunflower hearts and nyjer [[rspb-goldfinch]]. " + C.digestionGeneral],
    communication: [
      "The song is fast and twittering, with chirps and trills, and flocks keep in touch with a contact call made from notes of the song [[rspb-goldfinch]]. A flock is called a 'charm' [[rspb-goldfinch]].",
      C.syrinxGeneral + " " + C.breathingGeneral,
    ],
    migration: ["Many UK goldfinches stay all year, but some move south in winter, as far as Spain, and birds from northern Europe arrive [[rspb-goldfinch]]."],
    behaviour: ["Goldfinches are very sociable, often breeding in loose groups, and outside the breeding season they flock with other finches through trees and over stubble fields [[rspb-goldfinch|bto-goldfinch]]."],
    habitats: [
      "Goldfinches live wherever there are scattered bushes and trees and rough ground with thistles and other seeding plants [[rspb-goldfinch]]; the BTO records them most often in villages [[bto-goldfinch]].",
      "The UK has around 1.7 million pairs, up 148% between 1995 and 2024, helped by food in gardens [[bto-goldfinch]].",
    ],
    development: [
      C.altricialGeneral + " Goldfinch chicks are altricial and fledge at 13.5 to 16.5 days [[bto-goldfinch]].",
      "They usually breed at one year old and typically live about two years; the oldest ringed bird reached 10 [[bto-goldfinch]].",
    ],
  },
  reproduction: {
    mating: ["Goldfinches often breed in loose groups rather than spread-out territories [[rspb-goldfinch]]. " + C.reproGeneral],
    courtship: ["Their song carries the breeding season, and groups warble together [[rspb-goldfinch]]."],
    eggs: ["The usual clutch is five eggs. Goldfinches start late: the average first-egg date is 25 May. The female incubates for 12 to 14 days [[bto-goldfinch]]. " + C.eggGeneral],
    nesting: ["Their small, cup-shaped nests are made of moss, grass and plant fibres, and they nest between April and August [[rspb-goldfinch]]."],
    hatching: ["Chicks hatch helpless and downy [[bto-goldfinch]]."],
    care: ["Goldfinches raise two or even three broods a season [[rspb-goldfinch|bto-goldfinch]]."],
  },
  notes: { skeleton: { premaxilla: "Fine and pointed, to tease seeds out of thistles and teasels [[rspb-goldfinch]]." } },
};
export default b;

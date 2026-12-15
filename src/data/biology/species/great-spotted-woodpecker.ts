import type { BirdContent } from "../types";
import * as C from "../common";

const name = "Great spotted woodpecker";
const b: BirdContent = {
  slug: "great-spotted-woodpecker", name, sci: "Dendrocopos major", family: "Picidae", familyCommon: "woodpeckers", order: "Piciformes",
  intro: "With striking black, white and red plumage, the great spotted woodpecker announces itself with a loud call and a spring drumming display heard in woods across all but the far north of Britain [[bto-great-spotted-woodpecker|rspb-great-spotted-woodpecker]]. Its numbers have risen almost fivefold since 1967 [[bto-great-spotted-woodpecker]].",
  sections: {
    anatomy: [
      C.anatomyGeneral(name),
      "Woodpeckers weigh about 79 g [[bto-great-spotted-woodpecker]]. Their skull is specialised for hammering: the tongue and its supporting hyoid bones are extremely long and wrap around the back of the skull, and a structural study suggests this arrangement also helps absorb the shock of pecking [[jung2016]].",
      C.musclesGeneral,
    ],
    evolution: ["The great spotted woodpecker belongs to the woodpecker family, Picidae. Genome-scale family trees put hawks and eagles, owls, woodpeckers and kingfishers together on one major branch of the land birds, separate from the branch that holds falcons, parrots and passerines [[jarvis2014|prum2015]]."],
    feathers: [C.featherGeneral, "The male has a bright red patch on the back of the head, and young birds have a red crown [[rspb-great-spotted-woodpecker]]. Woodpeckers have a distinctive bouncing flight [[rspb-great-spotted-woodpecker]].", "Like all birds, woodpeckers replace worn feathers by moulting."],
    feeding: [
      "The main food is insects hidden under bark in dead wood, but the diet also includes tree seeds and the eggs and young of other birds [[bto-great-spotted-woodpecker]]. Woodpeckers are bold visitors to peanut and suet feeders [[rspb-great-spotted-woodpecker]]. " + C.digestionGeneral,
    ],
    communication: [
      "Drumming is the spring display, and the sharp 'tchick' or 'kik' call is a good clue [[rspb-great-spotted-woodpecker]].",
      C.syrinxGeneral + " " + C.breathingGeneral,
    ],
    migration: ["Most UK great spotted woodpeckers are resident, although some young birds move around after breeding [[rspb-great-spotted-woodpecker]]. Since 2008 they have colonised Ireland, with genetic studies pointing to Britain as the source [[bto-great-spotted-woodpecker]]."],
    behaviour: ["Woodpeckers excavate their own nest holes in mature trees each spring [[rspb-great-spotted-woodpecker]]."],
    habitats: [
      "Great spotted woodpeckers favour broadleaved woodland [[bto-great-spotted-woodpecker]], but visit gardens with mature trees and good feeders [[rspb-great-spotted-woodpecker]].",
      "There are about 130,000 pairs in the UK, up 373% since 1967, and the range has spread north across Scotland [[bto-great-spotted-woodpecker]].",
    ],
    development: [
      C.altricialGeneral + " Woodpecker chicks hatch naked and helpless and fledge at 19.5 to 23.5 days [[bto-great-spotted-woodpecker]].",
      "They usually breed at one year old; the oldest ringed bird was nearly 12 [[bto-great-spotted-woodpecker]].",
    ],
  },
  reproduction: {
    mating: ["Great spotted woodpeckers breed as pairs [[bto-great-spotted-woodpecker]]. " + C.reproGeneral],
    courtship: ["Drumming is the woodpecker's distinctive spring display [[rspb-great-spotted-woodpecker|bto-great-spotted-woodpecker]]."],
    eggs: ["The usual clutch is four to six eggs, first laid around 4 May, and incubation takes 14 to 16 days, mainly by the female [[bto-great-spotted-woodpecker]]. " + C.eggGeneral],
    nesting: ["They nest from April to June in a freshly excavated hole in a mature tree trunk [[rspb-great-spotted-woodpecker]]."],
    hatching: ["Chicks hatch naked and helpless [[bto-great-spotted-woodpecker]]."],
    care: ["Woodpeckers raise one brood a year [[bto-great-spotted-woodpecker]]."],
  },
  notes: { digestive: { tongue: "A woodpecker's tongue and hyoid bones are so long they loop around the back of the skull [[jung2016]]." }, skeleton: { skull: "The woodpecker skull and hyoid apparatus help absorb the shock of drumming and pecking [[jung2016]]." } },
};
export default b;

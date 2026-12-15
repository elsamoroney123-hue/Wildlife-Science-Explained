import type { BirdContent } from "../types";
import * as C from "../common";

const name = "Grey heron";
const b: BirdContent = {
  slug: "grey-heron", name, sci: "Ardea cinerea", family: "Ardeidae", familyCommon: "herons", order: "Pelecaniformes",
  intro: "Grey, black and white, the grey heron is often seen standing along rivers, lake margins or in flooded fields. In flight, its huge wings, long legs and folded neck make an unmistakable silhouette [[bto-grey-heron]].",
  sections: {
    anatomy: [C.anatomyGeneral(name), "Herons fly with the long neck folded back, not stretched out [[bto-grey-heron]]. When hunting they may stand with the neck stretched out, or hunched with it bent over the chest [[rspb-grey-heron]].", C.musclesGeneral],
    evolution: ["Herons belong to the order Pelecaniformes; genome-scale studies group them with pelicans, ibises and spoonbills [[jarvis2014|prum2015]]."],
    feathers: [C.featherGeneral, "Grey herons are grey, black and white, with an impressive wingspan [[bto-grey-heron]].", "Like all birds, herons replace worn feathers by moulting."],
    feeding: ["Grey herons hunt by standing still at the water's edge, looking for food [[rspb-grey-heron|bto-grey-heron]]. " + C.digestionGeneral],
    communication: ["Herons are largely silent away from their colonies, though flight is sometimes accompanied by a harsh 'kraank' [[bto-grey-heron]]. " + C.syrinxGeneral, C.breathingGeneral],
    migration: ["The BTO page does not describe UK grey herons as migrants; they are watched along rivers and lakes, and their breeding colonies have been counted since 1928 [[bto-grey-heron]]."],
    behaviour: ["Herons nest together in treetop colonies called heronries, some occupied for many decades [[bto-grey-heron]]."],
    habitats: ["Grey herons live along rivers and lakes and in flooded fields [[bto-grey-heron]].", "The UK holds about 11,000 pairs; numbers peaked in the early 2000s [[bto-grey-heron]]."],
    development: [C.altricialGeneral + " Heron chicks hatch helpless and downy and fledge at 50 to 55 days [[bto-grey-heron]].", "Herons usually breed at two years old and typically live about five years; the oldest ringed heron was nearly 24 [[bto-grey-heron]]."],
  },
  reproduction: {
    mating: ["Grey herons breed in colonies [[bto-grey-heron]]. " + C.reproGeneral],
    courtship: ["Herons are among the earliest UK breeders: the average first-egg date is 12 March, and some lay in February [[bto-grey-heron]]."],
    eggs: ["The usual clutch is three or four eggs, and both parents share the 26 to 27 days of incubation [[bto-grey-heron]]. " + C.eggGeneral],
    nesting: ["Nests are built high in trees in heronries, which the Heronries Census has followed since 1928 [[bto-grey-heron]]."],
    hatching: ["Chicks hatch helpless and downy [[bto-grey-heron]]."],
    care: ["Herons raise one brood a year, occasionally two [[bto-grey-heron]]."],
  },
};
export default b;

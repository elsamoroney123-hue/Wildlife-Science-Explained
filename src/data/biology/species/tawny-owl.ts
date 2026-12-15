import type { BirdContent } from "../types";
import * as C from "../common";

const name = "Tawny owl";
const b: BirdContent = {
  slug: "tawny-owl", name, sci: "Strix aluco", family: "Strigidae", familyCommon: "typical owls", order: "Strigiformes",
  intro: "The tawny owl is Britain's most widespread owl, found in forest, parks and large gardens, and it is the source of the familiar 'too-whit-too-woo' [[bto-tawny-owl]]. It does not breed in Ireland [[rspb-tawny-owl]].",
  sections: {
    anatomy: [C.anatomyGeneral(name), "Tawny owls weigh about 474 g [[bto-tawny-owl]].", C.musclesGeneral],
    evolution: ["The tawny owl belongs to the typical owl family, Strigidae. Genome-scale family trees put hawks and eagles, owls, woodpeckers and kingfishers together on one major branch of the land birds, separate from the branch that holds falcons, parrots and passerines [[jarvis2014|prum2015]]."],
    feathers: [C.featherGeneral, "Brown and grey-streaked plumage lets the tawny owl blend perfectly into woodland [[bto-tawny-owl]].", "Like all birds, tawny owls replace worn feathers by moulting."],
    feeding: ["Tawny owls hunt at night, which makes them hard to study [[rspb-tawny-owl]]. Like other owls they swallow small prey whole and cough up the fur and bones as pellets [[barnowltrust-pellets]]. " + C.digestionGeneral],
    communication: [
      "The 'too-whit-too-woo' is actually two birds: the female's 'too-whit' answers the male's hooting 'too-woo' [[bto-tawny-owl]]. Tawny owls are at their most vocal in autumn, when pairs on established territories are especially noisy [[bto-tawny-owl]].",
      C.syrinxGeneral + " " + C.breathingGeneral,
    ],
    migration: ["Tawny owls are mainly resident, and established pairs probably never leave their territories; young birds disperse in autumn [[rspb-tawny-owl]]."],
    behaviour: ["Tawny owls can live for over 20 years, often using the same territory and even the same nest hole or box all their lives [[bto-tawny-owl]]."],
    habitats: [
      "Tawny owls live in woodland, parks and large gardens across England, Wales and Scotland [[bto-tawny-owl|rspb-tawny-owl]].",
      "The UK had about 50,000 pairs in 2005, but numbers are down 39% since 1967 and the species is Amber listed. The causes are not known; habitat loss and lack of prey may play a part [[bto-tawny-owl|rspb-tawny-owl]].",
    ],
    development: [
      C.altricialGeneral + " Tawny owl chicks hatch helpless and downy and fledge at 34.5 to 38.5 days [[bto-tawny-owl]].",
      "Tawny owls usually breed at one year old and typically live about four years; the oldest ringed bird reached 23 [[bto-tawny-owl]].",
    ],
  },
  reproduction: {
    mating: ["Tawny owls form long-lasting pairs on territories they hold for life [[bto-tawny-owl|rspb-tawny-owl]]. " + C.reproGeneral],
    courtship: ["Pairs call to each other in the duet that gives 'too-whit-too-woo' [[bto-tawny-owl]]."],
    eggs: ["Tawny owls breed early: the average first-egg date is 23 March. The usual clutch is two or three eggs, incubated by the female for about 30 days [[bto-tawny-owl]]. " + C.eggGeneral],
    nesting: ["They nest in tree holes and nest boxes, often the same one year after year [[bto-tawny-owl]]."],
    hatching: ["Chicks hatch helpless and downy [[bto-tawny-owl]]."],
    care: ["Tawny owls raise one brood a year [[bto-tawny-owl]]."],
  },
  notes: { respiratory: { syrinx: "Produces the male's hooting 'too-woo' and the female's 'too-whit' reply [[bto-tawny-owl]]." } },
};
export default b;

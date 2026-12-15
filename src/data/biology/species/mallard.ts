import type { BirdContent } from "../types";
import * as C from "../common";

const name = "Mallard";
const b: BirdContent = {
  slug: "mallard", name, sci: "Anas platyrhynchos", family: "Anatidae", familyCommon: "ducks, geese and swans", order: "Anseriformes",
  intro: "The mallard is abundant and widespread on still, shallow water, from park ponds to coastal lagoons [[bto-mallard]]. It also has one of the most remarkable reproductive systems of any bird [[brennan2007]].",
  sections: {
    anatomy: [C.anatomyGeneral(name), "Mallards weigh about 1.2 kg [[bto-mallard]].", C.musclesGeneral],
    evolution: ["The mallard belongs to the duck, goose and swan family, Anatidae, part of the waterfowl. Waterfowl are an ancient lineage: Vegavis, a fossil from the Late Cretaceous of Antarctica, is a relative of ducks and geese that lived alongside non-avian dinosaurs, proving that modern bird groups had already started to split before the asteroid impact [[clarke2005]]."],
    feathers: [C.featherGeneral, "Like all birds, mallards replace worn feathers by moulting."],
    feeding: ["Mallards feed on still, shallow water [[bto-mallard]]. " + C.digestionGeneral],
    communication: [C.syrinxGeneral, C.breathingGeneral],
    migration: [
      "Our breeding mallards are largely sedentary, but most northern populations migrate [[bto-mallard]]. Ringing shows winter visitors come from France and the Netherlands east through the Baltic states to Finland, and many birds from Iceland and northern Europe winter here [[bto-mallard|rspb-mallard]].",
    ],
    behaviour: ["Very large numbers of mallards are released in some areas for shooting [[bto-mallard]], so not every mallard you see is wild-bred."],
    habitats: ["Mallards breed everywhere in the UK with suitable wetland, though they are rarer in the uplands [[rspb-mallard]].", "The UK holds about 61,000 pairs, up 129% since 1967, but the species is Amber listed, and winter numbers have fallen as fewer continental birds arrive [[bto-mallard]]."],
    development: [C.altricialGeneral + " Mallard ducklings are precocial and downy and fledge at 50 to 60 days [[bto-mallard]].", "Mallards usually breed at one year old and typically live about three years; the oldest ringed mallard reached 20 [[bto-mallard]]."],
  },
  reproduction: {
    mating: [C.reproGeneral + " " + "Waterfowl are an exception to the usual bird rule: most male birds have no penis, but male ducks, geese and swans do [[herrera2013]]."],
    courtship: ["Male ducks have a long, corkscrew-shaped phallus, and females have evolved equally complex oviducts with dead-end side pockets and spirals turning the opposite way. This looks like an evolutionary arms race that helps females control which male fathers their young [[brennan2007]]."],
    eggs: ["Mallards lay large clutches of 11 to 14 eggs, and the female incubates alone for 27 to 28 days [[bto-mallard]]. " + C.eggGeneral],
    nesting: ["Mallards can start breeding in February in good weather [[rspb-mallard]]."],
    hatching: ["Ducklings hatch downy and precocial, and June is the best month for seeing them [[bto-mallard|rspb-mallard]]."],
    care: ["Mallards raise one brood a year [[bto-mallard]]."],
  },
  notes: { body: { cloaca: "In male ducks a long, coiled phallus is everted from the cloaca, unlike in most birds [[brennan2007]]." } },
};
export default b;

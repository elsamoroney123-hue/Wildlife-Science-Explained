import type { BirdContent } from "../types";
import * as C from "../common";

const name = "Mute swan";
const b: BirdContent = {
  slug: "mute-swan", name, sci: "Cygnus olor", family: "Anatidae", familyCommon: "ducks, geese and swans", order: "Anseriformes",
  intro: "Large, bright white and with an orange bill, the mute swan combines grace and power and can be seen all year on lakes and rivers [[bto-mute-swan]]. At over 9 kg it is the heaviest bird on these pages [[bto-mute-swan]].",
  sections: {
    anatomy: [C.anatomyGeneral(name), "An adult mute swan averages about 9.4 kg [[bto-mute-swan]], nearly 1,800 times the weight of a goldcrest [[bto-goldcrest]]. Its wings are correspondingly long, averaging about 58 cm from wrist to wingtip [[bto-mute-swan]].", C.musclesGeneral],
    evolution: ["The mute swan belongs to the duck, goose and swan family, Anatidae, part of the waterfowl. Waterfowl are an ancient lineage: Vegavis, a fossil from the Late Cretaceous of Antarctica, is a relative of ducks and geese that lived alongside non-avian dinosaurs, proving that modern bird groups had already started to split before the asteroid impact [[clarke2005]]."],
    feathers: [C.featherGeneral, "The mute swan is the original ugly duckling: grey cygnets turn grey-brown and then white during their first year. Its orange bill separates it from the yellow-and-black bills of whooper and Bewick's swans [[bto-mute-swan]].", "Like all birds, swans replace worn feathers by moulting."],
    feeding: ["Mute swans feed mainly on water plants, dipping their heads or upending, and also graze grass in fields [[rspb-mute-swan]]. " + C.digestionGeneral],
    communication: ["Despite the name, mute swans grunt softly while feeding and hiss loudly when disturbed, especially near their young [[rspb-mute-swan]]. " + C.syrinxGeneral, C.breathingGeneral],
    migration: ["The mute swan is largely sedentary [[bto-mute-swan]]. Some birds stay on their territories all year, while others move long distances and form winter flocks [[rspb-mute-swan]]."],
    behaviour: ["Breeding pairs are fiercely protective, seeing off almost anything that comes too close [[rspb-mute-swan]]. Lead poisoning on lowland rivers has largely been solved by a ban on selling lead fishing weights [[rspb-mute-swan]]."],
    habitats: ["Mute swans live along rivers and on lakes [[bto-mute-swan]].", "The UK has about 7,000 pairs, up 22% between 1995 and 2024 [[bto-mute-swan]]."],
    development: [
      C.altricialGeneral + " Cygnets are precocial and downy, but take 120 to 150 days to fledge, the longest of any bird here [[bto-mute-swan]].",
      "Mute swans usually start breeding at four years old and typically live about ten years; the oldest ringed swan reached 29 [[bto-mute-swan]].",
    ],
  },
  reproduction: {
    mating: ["Many breeding pairs hold territories [[bto-mute-swan]]. " + C.reproGeneral + " " + "Waterfowl are an exception to the usual bird rule: most male birds have no penis, but male ducks, geese and swans do [[herrera2013]]."],
    courtship: ["Each spring pairs perform a synchronised display on the water, bowing with wings raised and then entwining their necks, often forming a heart shape [[rspb-mute-swan]]."],
    eggs: ["The female lays four to seven eggs and incubates them for 34 to 44 days while her partner stands guard [[bto-mute-swan|rspb-mute-swan]]. " + C.eggGeneral],
    nesting: ["The pair builds a large nest of reeds and other plants, usually hidden in waterside vegetation [[rspb-mute-swan]]."],
    hatching: ["Cygnets hatch downy and able to leave the nest soon after [[bto-mute-swan]]."],
    care: ["Swans raise one brood a year and guard the grey cygnets closely [[bto-mute-swan|rspb-mute-swan]]."],
  },
};
export default b;

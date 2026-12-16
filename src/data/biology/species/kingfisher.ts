import type { BirdContent } from "../types";
import * as C from "../common";

const name = "Common kingfisher";
const b: BirdContent = {
  slug: "kingfisher", name, sci: "Alcedo atthis", family: "Alcedinidae", familyCommon: "kingfishers", order: "Coraciiformes",
  intro: "Despite its brilliant plumage, the kingfisher can be hard to spot on a waterside branch; you usually hear its piping call first [[bto-kingfisher]]. It hunts fish by plunging from a perch [[rspb-kingfisher]].",
  sections: {
    anatomy: [
      C.anatomyGeneral(name),
      "A kingfisher weighs about 39 g [[bto-kingfisher]]. To keep sight of its target as it hits the water, it has a transparent third eyelid that works like built-in swimming goggles [[rspb-kingfisher]].",
      C.musclesGeneral,
    ],
    evolution: ["The kingfisher belongs to the kingfisher family, Alcedinidae. Genome-scale family trees put hawks and eagles, owls, woodpeckers and kingfishers together on one major branch of the land birds, separate from the branch that holds falcons, parrots and passerines [[jarvis2014|prum2015]]."],
    feathers: [C.featherGeneral, "Kingfishers fly fast and low over water [[rspb-kingfisher]].", "Like all birds, kingfishers replace worn feathers by moulting."],
    feeding: ["Kingfishers hunt fish from riverside perches, occasionally hovering above the water [[rspb-kingfisher]]. Water quality and the supply of prey fish may affect their numbers [[bto-kingfisher]]. " + C.digestionGeneral],
    communication: ["The piping call is usually the first sign of a kingfisher [[bto-kingfisher]]. " + C.syrinxGeneral, C.breathingGeneral],
    migration: ["Kingfishers are resident, but some move away from breeding territories in winter, especially juveniles, sometimes to the coast [[bto-kingfisher]]."],
    behaviour: ["Male kingfishers are fiercely territorial over their feeding grounds, and fights between rivals can escalate quickly [[rspb-kingfisher]]."],
    habitats: [
      "Kingfishers are widespread on lowland rivers and still waters [[bto-kingfisher]]. They suffer in hard winters and where watercourses are polluted or poorly managed [[rspb-kingfisher|bto-kingfisher]].",
      "The UK holds about 3,850 pairs, down 7% between 1995 and 2024 [[bto-kingfisher]].",
    ],
    development: [
      C.altricialGeneral + " Kingfisher chicks hatch naked and helpless and fledge at 22.5 to 26 days [[bto-kingfisher]].",
      "Kingfishers live fast: they usually breed at one year old, typically live about two years, and the oldest ringed bird was only four and a half [[bto-kingfisher]].",
    ],
  },
  reproduction: {
    mating: ["Kingfishers breed as territorial pairs along rivers [[rspb-kingfisher|bto-kingfisher]]. " + C.reproGeneral],
    courtship: ["The average first-egg date is 25 April, but laying runs from April to July [[bto-kingfisher]]."],
    eggs: ["The usual clutch is five to seven eggs, and both parents share the 20 days of incubation [[bto-kingfisher]]. " + C.eggGeneral],
    nesting: ["After breeding, young kingfishers leave home to search for territories of their own, so more kingfishers are about than usual [[rspb-kingfisher]]."],
    hatching: ["Chicks hatch naked and helpless [[bto-kingfisher]]."],
    care: ["Kingfishers raise one or two broods a year, occasionally three [[bto-kingfisher]]."],
  },
  notes: { skeleton: { "sclerotic-ring": "Kingfishers have a transparent third eyelid that protects the eye as they dive [[rspb-kingfisher]]." } },
};
export default b;

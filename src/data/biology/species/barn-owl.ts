import type { BirdContent } from "../types";
import * as C from "../common";

const name = "Barn owl";
const b: BirdContent = {
  slug: "barn-owl", name, sci: "Tyto alba", family: "Tytonidae", familyCommon: "barn owls", order: "Strigiformes",
  intro: "With its heart-shaped face, grey-buff wings and pure white underparts, and its readiness to hunt in daylight, the barn owl is one of Britain's most popular birds [[bto-barn-owl]]. It can catch prey in complete darkness using hearing alone [[payne1971]].",
  sections: {
    anatomy: [
      C.anatomyGeneral(name),
      "A barn owl weighs about 337 g [[bto-barn-owl]]. Its heart-shaped facial disc collects sound like a satellite dish, and its ear openings are set asymmetrically, one higher than the other. Experiments showed barn owls use differences in the timing of sound between the two ears to judge left and right, and differences in loudness, created by the asymmetry, to judge up and down [[knudsen1979]].",
      C.musclesGeneral,
    ],
    evolution: ["The barn owl belongs to the barn owl family, Tytonidae, a separate family from the 'typical' owls such as the tawny owl. Genome-scale family trees put hawks and eagles, owls, woodpeckers and kingfishers together on one major branch of the land birds, separate from the branch that holds falcons, parrots and passerines [[jarvis2014|prum2015]]."],
    feathers: [C.featherGeneral, "Barn owls are usually seen hunting in silent flight low over vegetation [[bto-barn-owl]].", "Like all birds, barn owls replace worn feathers by moulting."],
    feeding: [
      "In famous experiments, barn owls caught mice in total darkness, guided only by the rustling sounds the prey made [[payne1971]].",
      "Barn owls usually swallow their prey whole. They cannot digest fur and bones, so they cough these up as a pellet, typically one or two a night, each often holding the remains of four or five small mammals. Taking pellets apart shows exactly what an owl has eaten [[barnowltrust-pellets]]. " + C.digestionGeneral,
    ],
    communication: [C.syrinxGeneral, C.breathingGeneral],
    migration: ["British and Irish barn owls are sedentary all year, with movements mostly limited to young birds dispersing [[bto-barn-owl]]."],
    behaviour: ["Barn owls are easiest to see in autumn and winter, when they often hunt in daylight, and sometimes hunt along country roads at night [[rspb-barn-owl]]. They also perch on fence posts [[bto-barn-owl]]."],
    habitats: [
      "Barn owls hunt low over rough grassland and similar vegetation [[bto-barn-owl]]. They are protected by Schedule 1, so disturbing them at the nest needs a licence [[bto-barn-owl]].",
      "The UK holds about 4,000 pairs, with numbers up 223% between 1995 and 2024; as a nocturnal bird it is hard to monitor, so trends are uncertain [[bto-barn-owl|rspb-barn-owl]].",
    ],
    development: [
      C.altricialGeneral + " Barn owl chicks hatch helpless and downy and take 52 to 60 days to fledge [[bto-barn-owl]].",
      "Barn owls usually breed at one year old and typically live about four years; the oldest ringed bird reached 15 [[bto-barn-owl]].",
    ],
  },
  reproduction: {
    mating: ["Barn owls breed as pairs [[bto-barn-owl]]. " + C.reproGeneral],
    courtship: ["Breeding depends heavily on food: the average first-egg date is 6 May, but the range runs from late March to July [[bto-barn-owl]]."],
    eggs: ["The usual clutch is four to six eggs, and the female incubates for about 32 days [[bto-barn-owl]]. " + C.eggGeneral],
    nesting: ["Pellets build up at roost and nest sites, which helps surveyors find where barn owls are living [[barnowltrust-pellets]]."],
    hatching: ["Chicks hatch helpless and downy [[bto-barn-owl]]."],
    care: ["In good small-mammal years, barn owls can raise six or more chicks, but in poor years only one or two survive. Pairs can raise two broods [[bto-barn-owl]]."],
  },
  notes: { skeleton: { skull: "The barn owl's ear openings are set asymmetrically, helping it pinpoint sounds up and down as well as left and right [[knudsen1979]]." }, digestive: { gizzard: "Fur and bones are packed into a pellet here and coughed up later [[barnowltrust-pellets]]." } },
};
export default b;

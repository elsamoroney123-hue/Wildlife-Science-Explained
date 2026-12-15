import type { BirdContent } from "../types";
import * as C from "../common";

const name = "Wren";
const b: BirdContent = {
  slug: "wren", name, sci: "Troglodytes troglodytes", family: "Troglodytidae", familyCommon: "wrens", order: "Passeriformes",
  intro: "Small, chestnut-brown and with a short cocked tail, the wren is the most numerous wild breeding bird in the UK. It is usually heard before it is seen: for such a tiny bird its song is remarkably loud [[bto-wren]].",
  sections: {
    anatomy: [
      C.anatomyGeneral(name),
      "A wren weighs about 10 g [[bto-wren]]. Being so small has a cost: wren numbers drop after cold winters [[bto-wren]]. More than 60 wrens were once found packed into one nest box to keep warm [[rspb-wren]].",
      C.musclesGeneral,
    ],
    evolution: [
      C.evoPasserine(name),
      "Wrens belong to the family Troglodytidae. On remote islands, wren populations have been isolated for so long that they have become separate subspecies [[bto-wren]].",
    ],
    feathers: [C.featherGeneral, "Wrens are chestnut brown with a short tail often cocked upright [[bto-wren]].", C.moultResident(name)],
    feeding: ["Wrens are always on the move in undergrowth, crevices and trees, searching for insects and spiders, including beetles, caterpillars and flies. They also eat seeds and berries, especially in winter, and pick up crumbs under feeders [[rspb-wren]]. " + C.digestionGeneral],
    communication: [
      "The song is a run of high-pitched whistles ending in a trill, delivered at full volume, and the alarm is a scolding 'tik-tik-tik' [[bto-wren|rspb-wren]]. Wrens sing all year, dawn to dusk, but best from March to May [[rspb-wren]].",
      C.syrinxGeneral + " " + C.breathingGeneral,
    ],
    migration: ["Most wrens stay in the UK all year, although some birds from colder parts of Europe move south for winter [[rspb-wren]]."],
    behaviour: ["Wrens are hard to see because they are tiny and keep to cover, flitting through undergrowth and rocky crevices [[rspb-wren]]. In cold snaps they roost communally, sometimes in large numbers [[rspb-wren]]."],
    habitats: [
      "Wrens live almost everywhere, from farmland, woodland and uplands to towns and gardens [[bto-wren]], and are most frequent in broadleaved woods [[bto-wren]].",
      "There are about 11 million territories in the UK, 127% more than in 1967, but numbers swing with winter weather and the species is Amber listed [[bto-wren|rspb-wren]].",
    ],
    development: [
      C.altricialGeneral + " Wren chicks are altricial and fledge at 14.5 to 18 days [[bto-wren]].",
      "Wrens usually breed at one year old and live about two years; the oldest ringed wren reached 7 [[bto-wren]].",
    ],
  },
  reproduction: {
    mating: ["Male wrens build nests for females to choose from [[rspb-wren]]. " + C.reproGeneral],
    courtship: ["Courtship is a building contest: males build several nests in nooks of trees, climbers, walls and banks, and a female inspects them before choosing one [[rspb-wren]]."],
    eggs: ["A female lays five or six eggs on average, first clutches around 2 May, and incubates them alone for 16 to 18 days [[bto-wren|rspb-wren]]. " + C.eggGeneral],
    nesting: ["The chosen nest, in dense vegetation, a hole, bank, shed or nest box, is lined with feathers by the female [[rspb-wren]]."],
    hatching: ["Chicks hatch helpless and downy [[bto-wren]]."],
    care: ["Wrens nest from April to July and usually raise two broods [[rspb-wren|bto-wren]]."],
  },
  notes: { digestive: { gizzard: "Grinds beetles, caterpillars and flies, plus seeds in winter [[rspb-wren]]." }, respiratory: { syrinx: "For a 10 g bird, the wren's song is remarkably loud [[bto-wren]]." } },
};
export default b;

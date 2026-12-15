import type { BirdContent } from "../types";
import * as C from "../common";

const name = "Goldcrest";
const b: BirdContent = {
  slug: "goldcrest", name, sci: "Regulus regulus", family: "Regulidae", familyCommon: "kinglets and crests", order: "Passeriformes",
  intro: "Weighing about the same as a 20p coin, the goldcrest vies with its close relative the firecrest for the title of the UK's smallest breeding bird [[rspb-goldcrest|bto-goldcrest]]. Yet each autumn thousands cross the North Sea to spend the winter here [[bto-goldcrest]].",
  sections: {
    anatomy: [
      C.anatomyGeneral(name),
      "An adult goldcrest weighs about 5.3 g [[bto-goldcrest]]. Its thin beak is ideal for picking insects from between pine needles, and it often dangles upside down while hunting through foliage [[rspb-goldcrest]].",
      C.musclesGeneral,
    ],
    evolution: [C.evoPasserine(name), "Goldcrests belong to the small family Regulidae, the kinglets, which includes the firecrest [[bto-goldcrest]]."],
    feathers: [
      C.featherGeneral,
      "The goldcrest is named for the bright stripe on its crown. When males display, the crest shows a deeper orange [[rspb-goldcrest]].",
      C.moultResident(name),
    ],
    feeding: ["Goldcrests feed only on invertebrates such as aphids, caterpillars, springtails and spiders [[rspb-goldcrest]]. " + C.digestionGeneral],
    communication: ["Their high-pitched 'tsee' call is usually heard well before the bird is seen [[rspb-goldcrest]]. " + C.syrinxGeneral, C.breathingGeneral],
    migration: [
      "British goldcrests stay put, but birds breeding in Scandinavia, eastern Poland and Russia migrate to the UK, arriving in October [[rspb-goldcrest]]. Impressive numbers can turn up on the east coast in autumn, recovering in the dunes after crossing the North Sea [[bto-goldcrest]].",
      "People once found it so hard to believe that such a tiny bird could make the crossing that they thought goldcrests rode on the backs of migrating woodcocks, earning them the nickname 'woodcock pilots' [[rspb-goldcrest]].",
    ],
    behaviour: ["In winter, goldcrests often tag along with roaming tit flocks [[rspb-goldcrest]]. Being so small makes them vulnerable in cold weather, and numbers fluctuate with the harshness of the seasons [[bto-goldcrest]]."],
    habitats: [
      "Goldcrests are widely distributed throughout Britain and Ireland [[bto-goldcrest]] and search trees, especially conifers, for tiny invertebrates [[bto-goldcrest]]. They are most likely to be seen in the treetops of conifer and mixed woodland, but also visit parks and gardens with mature trees [[rspb-goldcrest]]. Densities rise in conifer plantations as the trees mature [[bto-goldcrest]].",
      "The UK has around 790,000 territories, 16% more than in 1995 [[bto-goldcrest]].",
    ],
    development: [
      C.altricialGeneral + " Goldcrest chicks are altricial and fledge at 16.5 to 18 days [[bto-goldcrest]].",
      "Most breed at one year old and typically live about two years; the oldest ringed goldcrest reached just over 5 [[bto-goldcrest]]. It is thought that eight out of ten goldcrests die each winter [[rspb-goldcrest]].",
    ],
  },
  reproduction: {
    mating: ["With such high winter losses, goldcrests depend on producing lots of young [[rspb-goldcrest]]. " + C.reproGeneral],
    courtship: ["Displaying males raise the crest, which shows a deeper orange than at other times [[rspb-goldcrest]]."],
    eggs: [
      "The usual clutch is six to eight eggs, with first clutches around 2 May; the female incubates for 16 to 19 days [[bto-goldcrest]]. A female can lay up to 12 eggs, which together weigh about one and a half times her own body weight [[bto-goldcrest|rspb-goldcrest]]. " + C.eggGeneral,
    ],
    nesting: ["Goldcrests nest all over the UK, mostly in woodland [[rspb-goldcrest]]."],
    hatching: ["Chicks hatch helpless and downy [[bto-goldcrest]]."],
    care: ["Goldcrests typically raise two broods a year [[bto-goldcrest]]."],
  },
  notes: {
    body: { ovary: "A goldcrest can lay up to 12 eggs, together weighing about one and a half times her body weight [[rspb-goldcrest]]." },
    skeleton: { premaxilla: "Thin and fine, for picking insects from between pine needles [[rspb-goldcrest]]." },
  },
};
export default b;

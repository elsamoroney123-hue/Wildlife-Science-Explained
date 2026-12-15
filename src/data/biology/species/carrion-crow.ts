import type { BirdContent } from "../types";
import * as C from "../common";

const name = "Carrion crow";
const b: BirdContent = {
  slug: "carrion-crow", name, sci: "Corvus corone", family: "Corvidae", familyCommon: "crows", order: "Passeriformes",
  intro: "Large, noisy, intelligent and inquisitive, the all-black carrion crow is one of the cleverest and most adaptable birds in Britain [[bto-carrion-crow|rspb-carrion-crow]]. Crows and their relatives rival apes in some kinds of problem solving [[emery2004]].",
  sections: {
    anatomy: [
      C.anatomyGeneral(name),
      "A carrion crow weighs about 500 g [[bto-carrion-crow]], roughly 25 times as much as a robin [[bto-robin]].",
      C.musclesGeneral,
    ],
    evolution: [
      C.evoPasserine(name),
      "Crows belong to the Corvidae, the crow family, along with rooks, jackdaws and magpies [[rspb-carrion-crow]]. In the far north-west of Scotland and most of Ireland the carrion crow is replaced by its close relative the hooded crow, and where the two meet they hybridise [[bto-carrion-crow]].",
    ],
    feathers: [C.featherGeneral, "Carrion crows are black all over [[rspb-carrion-crow]].", C.moultResident(name)],
    feeding: [
      "Carrion crows are opportunists with a broad diet: scraps on city streets, seeds and fruit, carrion (hence the name), eggs and young birds. At gardens they make nervous hit-and-run raids on bird tables, but soon learn when it is safe to return [[rspb-carrion-crow]]. " + C.digestionGeneral,
    ],
    communication: ["Crows are noisy birds [[bto-carrion-crow]]. " + C.syrinxGeneral, C.breathingGeneral],
    migration: ["Carrion crows hold large breeding territories [[bto-carrion-crow]], and like most crows they become more sociable in winter, sometimes joining mixed flocks with rooks and jackdaws [[rspb-carrion-crow]]."],
    behaviour: [
      "Crows are usually seen alone or in pairs, though they sometimes form flocks [[rspb-carrion-crow]]. The crow family is famous for its intelligence: corvids cache food and remember where they hid it, some species use and even make tools, and some can plan ahead. These abilities evolved separately from those of apes [[emery2004]].",
    ],
    habitats: [
      "Carrion crows are most frequent in towns and also common on pasture, in villages and in broadleaved woods [[bto-carrion-crow]].",
      "The UK holds about 1.1 million territories, 15% more than in 1995 [[bto-carrion-crow]].",
    ],
    development: [
      C.altricialGeneral + " Crow chicks are altricial and fledge at 28.5 to 29.5 days [[bto-carrion-crow]].",
      "Crows usually start breeding at two years old and typically live about four years; the oldest ringed crow lived nearly 21 years [[bto-carrion-crow]].",
    ],
  },
  reproduction: {
    mating: ["Carrion crows breed as pairs holding large territories [[bto-carrion-crow]]. " + C.reproGeneral],
    courtship: ["Crows are usually seen alone or in pairs, and they are secretive about their nests [[rspb-carrion-crow]]."],
    eggs: ["The usual clutch is three or four eggs, first laid around 7 April, and the female incubates for 18 to 20 days [[bto-carrion-crow]]. Since 1968, crows have advanced their laying date by eight days [[bto-carrion-crow]]. " + C.eggGeneral],
    nesting: ["Crows build large stick nests on buildings, cliffs, pylons and trees, and are more secretive about them than rooks or magpies [[bto-carrion-crow|rspb-carrion-crow]]."],
    hatching: ["Chicks hatch helpless and downy [[bto-carrion-crow]]."],
    care: ["Carrion crows raise one brood a year in spring, and nest failure rates have fallen steeply since 1968 [[bto-carrion-crow]]."],
  },
};
export default b;

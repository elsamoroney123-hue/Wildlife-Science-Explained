import type { BirdContent } from "../types";
import * as C from "../common";

const name = "Kestrel";
const b: BirdContent = {
  slug: "kestrel", name, sci: "Falco tinnunculus", family: "Falconidae", familyCommon: "falcons", order: "Falconiformes",
  intro: "This small falcon is one of our most familiar birds of prey, absent only from Shetland, parts of north-west Scotland and central Wales [[bto-kestrel]]. Its hovering over road verges earned it the old name 'windhover' [[rspb-kestrel]].",
  sections: {
    anatomy: [
      C.anatomyGeneral(name),
      "Kestrels weigh about 205 g and have pointed wings and a long tail [[bto-kestrel|rspb-kestrel]]. Their eyesight is remarkable: kestrels can see ultraviolet light [[rspb-kestrel]].",
      C.musclesGeneral,
    ],
    evolution: ["The kestrel is a falcon, and falcons are a classic surprise of DNA-era bird science. Although they look like hawks, large genome-scale studies place falcons closest to parrots and passerines, not to hawks and eagles [[jarvis2014|prum2015]]."],
    feathers: [
      C.featherGeneral,
      "Males have a slate-grey head and uppertail with a single black band at the tip [[rspb-kestrel]]. While hovering, a kestrel keeps its head perfectly still and constantly adjusts its tail and wing feathers to hold position [[rspb-kestrel]].",
    ],
    feeding: [
      "Kestrels hunt over grassland for small mammals, especially voles, and small birds [[bto-kestrel]]. A kestrel hovers, eyes fixed on the ground, then drops onto its prey [[rspb-kestrel]]. " + C.digestionGeneral,
      "In a classic experiment, wild kestrels were attracted to vole scent marks (urine and droppings) that are visible in ultraviolet light, suggesting they can find good vole patches from the air [[viitala1995]].",
      "Field voles go through roughly four-year population cycles, but the BTO notes there is no evidence that UK kestrel numbers rise and fall with them, possibly because kestrels switch to other prey such as birds and insects [[bto-kestrel]].",
    ],
    communication: [C.syrinxGeneral, C.breathingGeneral],
    migration: ["Neither the BTO nor the RSPB page describes British kestrels as migrants. They are found across almost all of Britain [[bto-kestrel]] and hunt open habitats such as grassland, farmland and heathland [[rspb-kestrel]]."],
    behaviour: [
      "Hovering is the kestrel's signature: it holds itself in place over one spot, then drops. You can also see kestrels perched on fence posts scanning the ground [[rspb-kestrel]].",
      "Kestrel numbers have fallen and the causes are unclear. Possible factors include loss of grassy habitat for voles, secondary poisoning from poisoned prey, and, in some areas, predation by goshawks [[bto-kestrel|rspb-kestrel]].",
    ],
    habitats: [
      "Kestrels prefer open habitats such as grassland, farmland and heathland where they can see their prey [[bto-kestrel|rspb-kestrel]]. Road verges are rich in small rodents, which is why kestrels so often hunt over them [[bto-kestrel]].",
      "The UK holds about 31,000 pairs, down 39% between 1995 and 2024 [[bto-kestrel]].",
    ],
    development: [
      C.altricialGeneral + " Kestrel chicks hatch altricial and downy and fledge at 32 to 37 days [[bto-kestrel]].",
      "Kestrels usually breed at one year old and typically live about four years; the oldest ringed kestrel was nearly 16 [[bto-kestrel]].",
    ],
  },
  reproduction: {
    mating: ["Kestrels breed as pairs [[bto-kestrel]]. " + C.reproGeneral],
    courtship: ["Pairs settle on a nest cavity or box in spring, and the average first-egg date is 1 May [[bto-kestrel]]."],
    eggs: ["The usual clutch is four or five eggs, first laid around 1 May. The female does most of the incubating, occasionally relieved by the male, for 28 to 29 days [[bto-kestrel]]. " + C.eggGeneral],
    nesting: ["Kestrels nest in cavities and readily use nest boxes, which has allowed detailed studies of their breeding [[bto-kestrel]]."],
    hatching: ["Chicks hatch covered in down but helpless [[bto-kestrel]]."],
    care: ["Kestrels raise one brood a year, and the young leave the nest after about five weeks [[bto-kestrel]]."],
  },
  notes: {
    skeleton: { "sclerotic-ring": "Supports the kestrel's eye, which can see ultraviolet light [[rspb-kestrel]]." },
    wing: { primaries: "Long, pointed falcon wings; while hovering the kestrel constantly adjusts wings and tail to stay in place [[rspb-kestrel]]." },
  },
};
export default b;

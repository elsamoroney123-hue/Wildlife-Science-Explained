import type { BirdContent } from "../types";
import * as C from "../common";

const name = "Peregrine";
const b: BirdContent = {
  slug: "peregrine", name, sci: "Falco peregrinus", family: "Falconidae", familyCommon: "falcons", order: "Falconiformes", rspbSlug: "peregrine-falcon",
  intro: "With a streamlined body, razor-sharp talons and incredible eyesight, the peregrine is the ultimate high-speed hunter: in a stoop it can reach around 320 km/h (about 200 mph), making it the fastest animal on the planet [[rspb-peregrine]]. After crashing in the 1960s, it has made a remarkable comeback [[bto-peregrine|rspb-peregrine]].",
  sections: {
    anatomy: [
      C.anatomyGeneral(name),
      "For a falcon the peregrine has a muscular, chunky build [[bto-peregrine]]. Physics models of an idealised falcon show how, by tucking its wings into a streamlined shape, a stooping peregrine can keep accelerating to far higher speeds than in level flight, and how it must pull out of the dive gradually to survive the forces involved [[tucker1998]].",
      C.musclesGeneral,
    ],
    evolution: ["The peregrine is a falcon, and falcons are a classic surprise of DNA-era bird science. Although they look like hawks, large genome-scale studies place falcons closest to parrots and passerines, not to hawks and eagles [[jarvis2014|prum2015]]."],
    feathers: [C.featherGeneral, "Peregrines are swift and agile, chasing prey in flight [[rspb-peregrine]]. In a stoop, the wings are folded close to the body to cut drag [[tucker1998]]."],
    feeding: ["Peregrines mostly eat medium-sized birds such as waders and pigeons, but have also taken smaller birds and even bats [[rspb-peregrine]]. Towns offer plentiful prey, which has helped lowland peregrines [[bto-peregrine]]. " + C.digestionGeneral],
    communication: [C.syrinxGeneral, C.breathingGeneral],
    migration: ["In winter, peregrines that breed in the uplands often move lower down to estuaries and coasts [[rspb-peregrine]]."],
    behaviour: [
      "Peregrines hit a low point in the 1960s because of persecution and pesticides in the food chain [[rspb-peregrine]]. They are still illegally killed to stop them taking game birds and racing pigeons, and eggs and chicks are taken for collections and falconry [[rspb-peregrine]]. Upland birds are declining, partly due to ongoing persecution [[bto-peregrine]].",
    ],
    habitats: [
      "UK strongholds are the uplands of the north and west and rocky sea coasts [[rspb-peregrine]]. Peregrines traditionally nest on sea cliffs, crags and quarries, but now also use tall buildings, from cooling towers to cathedrals [[rspb-peregrine|bto-peregrine]].",
      "The UK had about 1,750 pairs in 2014 [[bto-peregrine]].",
    ],
    development: [
      C.altricialGeneral + " Peregrine chicks are altricial and downy, and fledge at 39 to 40 days [[bto-peregrine]].",
      "Peregrines usually breed at two years old and typically live about seven years; the oldest ringed bird reached almost 22 [[bto-peregrine]].",
    ],
  },
  reproduction: {
    mating: ["Peregrines breed as pairs on traditional cliff ledges or tall buildings [[bto-peregrine|rspb-peregrine]]. " + C.reproGeneral],
    courtship: ["Breeding starts early: the average first-egg date is 6 April [[bto-peregrine]]."],
    eggs: ["The usual clutch is three or four eggs. The female does most of the incubation, occasionally helped by the male, for 30 to 32 days [[bto-peregrine]]. " + C.eggGeneral],
    nesting: ["Peregrines lay their eggs on ledges on sea cliffs, crags and quarries, and increasingly on cathedrals and other tall buildings [[rspb-peregrine]]."],
    hatching: ["Chicks hatch covered in down but helpless [[bto-peregrine]]."],
    care: ["Peregrines raise one brood a year, and the young fledge at about 39 to 40 days [[bto-peregrine]]."],
  },
  notes: {
    skeleton: { keel: "For a falcon the peregrine is muscular and chunky [[bto-peregrine]]; the keel anchors those big flight muscles." },
  },
};
export default b;

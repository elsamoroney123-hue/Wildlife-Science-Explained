import type { BirdContent } from "../types";
import * as C from "../common";

const name = "Lapwing";
const b: BirdContent = {
  slug: "lapwing", name, sci: "Vanellus vanellus", family: "Charadriidae", familyCommon: "plovers", order: "Charadriiformes",
  intro: "The noisy, tumbling display flights of this green and white plover are a welcome, if increasingly rare, sign of spring [[bto-lapwing]]. Also called the peewit after its call, it is now Red listed after a 65% decline [[rspb-lapwing|bto-lapwing]].",
  sections: {
    anatomy: [C.anatomyGeneral(name), "Lapwings weigh about 250 g [[bto-lapwing]]. The name 'lapwing' describes its wavering flight [[rspb-lapwing]].", C.musclesGeneral],
    evolution: ["The lapwing belongs to the Charadriiformes, the large order of shorebirds that also includes gulls and auks, which genome-scale studies confirm as one natural group [[jarvis2014|prum2015]]."],
    feathers: [C.featherGeneral, "Lapwings have glossy dark green plumage that often looks black at a distance, and a long crest [[bto-lapwing]].", "Like all birds, lapwings replace worn feathers by moulting."],
    feeding: ["Lapwings eat earthworms, leatherjackets, beetles, ants and other ground invertebrates, plus small frogs and snails, feeding where these are plentiful such as grazed pasture and wet grassland [[rspb-lapwing]]. " + C.digestionGeneral],
    communication: ["Listen for the electronic-sounding 'pee-wit' call [[rspb-lapwing]]. " + C.syrinxGeneral, C.breathingGeneral],
    migration: ["UK lapwings are partial migrants: many stay all winter, but some migrate, and severe cold can push continental birds to the UK [[rspb-lapwing]]. Winter numbers have shifted east and towards the coast [[bto-lapwing]]."],
    behaviour: ["In the breeding season, males perform tumbling, zooming display flights to impress females [[rspb-lapwing]]."],
    habitats: ["Lapwings breed mainly on farmland, wet grassland, fens and marshes [[rspb-lapwing]]. Changes in land management and increased predation have reduced their breeding sites [[bto-lapwing]].", "The UK holds about 98,000 pairs, down 65% since 1967 [[bto-lapwing]]."],
    development: [C.altricialGeneral + " Lapwing chicks are precocial and downy, and parents often walk chicks from arable nests onto grazed pasture to feed [[bto-lapwing|rspb-lapwing]]. They fledge at 35 to 40 days [[bto-lapwing]].", "Lapwings usually breed at two years old and typically live about five years; the oldest ringed bird reached 21 [[bto-lapwing]]."],
  },
  reproduction: {
    mating: ["Lapwings breed between mid-March and June [[rspb-lapwing]]. " + C.reproGeneral],
    courtship: ["Males tumble and zoom over the breeding fields with loud calls to attract females [[rspb-lapwing|bto-lapwing]]."],
    eggs: ["The clutch is almost always four eggs, first laid around 12 April, incubated mainly by the female for 25 to 34 days [[bto-lapwing]]. " + C.eggGeneral],
    nesting: ["Lapwings nest on the ground, on spring-tilled arable land or short grassland with few livestock, so farm machinery is a risk to nests [[rspb-lapwing]]."],
    hatching: ["Chicks hatch downy and leave the nest soon after to feed themselves [[bto-lapwing|rspb-lapwing]]."],
    care: ["Lapwings raise one brood a year, and parents lead chicks to good feeding areas [[bto-lapwing|rspb-lapwing]]."],
  },
};
export default b;

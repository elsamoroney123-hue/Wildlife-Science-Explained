import type { BirdContent } from "../types";
import * as C from "../common";

const name = "Magpie";
const b: BirdContent = {
  slug: "magpie", name, sci: "Pica pica", family: "Corvidae", familyCommon: "crows", order: "Passeriformes",
  intro: "With iridescent black and white plumage, a long tail and endless curiosity, the magpie is among our most distinctive birds, and it features in folklore across Europe [[bto-magpie]]. It was also the first non-mammal shown to recognise itself in a mirror [[prior2008]].",
  sections: {
    anatomy: [
      C.anatomyGeneral(name),
      "Magpies weigh about 213 g. At least a third of their 45 cm length is the long, stiff tail [[bto-magpie]].",
      C.musclesGeneral,
    ],
    evolution: [C.evoPasserine(name), "Magpies are members of the crow family, Corvidae, a group known for large brains and complex behaviour [[emery2004]]."],
    feathers: [
      C.featherGeneral,
      "In dull light a magpie looks black with white flanks, belly and wing patches, but in sunshine the black feathers shine with iridescent colour [[bto-magpie]].",
      C.moultResident(name),
    ],
    feeding: ["Magpies eat small vertebrates such as mice, eggs and young birds, insects, earthworms, seeds, berries, waste and carrion [[rspb-magpie]]. " + C.digestionGeneral],
    communication: [
      "The most distinctive call is a fast, repetitive 'chac-chac-chac', often given when agitated, and captive magpies have proved to be capable mimics [[bto-magpie]].",
      C.syrinxGeneral + " " + C.breathingGeneral,
    ],
    migration: ["Magpies are a resident species and do not migrate [[rspb-magpie]]. They are common across most of Britain and Ireland apart from the north and north-west of Scotland [[bto-magpie]]."],
    behaviour: [
      "Non-breeding magpies gather in flocks of up to 100 or more, while breeding pairs are very territorial [[rspb-magpie]].",
      "In a famous experiment, magpies with a coloured mark placed where they could only see it in a mirror tried to remove it. This was evidence of mirror self-recognition, which had previously been shown only in some mammals [[prior2008]].",
    ],
    habitats: [
      "Magpies are most frequent in towns and villages [[bto-magpie]] and nest in woodland edges, scrub, orchards, tall hedgerows and scattered trees in open country [[rspb-magpie]].",
      "There are about 610,000 territories in the UK, 104% more than in 1967 [[bto-magpie]].",
    ],
    development: [
      C.altricialGeneral + " Magpie chicks hatch altricial and naked, and fledge at 26 to 31 days [[bto-magpie]].",
      "Magpies typically breed at two years old and live about five years; the oldest ringed magpie reached 21 [[bto-magpie]].",
    ],
  },
  reproduction: {
    mating: ["Breeding magpies form territorial pairs [[rspb-magpie]]. " + C.reproGeneral],
    courtship: ["Nest building runs from March to June, but some pairs start in midwinter [[rspb-magpie]]."],
    eggs: ["The usual clutch is five or six eggs, first laid around 22 April, and the female incubates for about 20 days [[bto-magpie]]. " + C.eggGeneral],
    nesting: ["Magpies nest in tall hedgerows, scrub, orchards, woodland edges and isolated trees [[rspb-magpie]]."],
    hatching: ["Chicks hatch naked and helpless [[bto-magpie]]."],
    care: ["Magpies raise one brood a year. Clutch and brood sizes have fallen over time, but fewer nests now fail at the egg and chick stages [[bto-magpie]]."],
  },
  notes: { skeleton: { pygostyle: "Anchors the magpie's long, stiff tail, at least a third of its 45 cm length [[bto-magpie]]." } },
};
export default b;

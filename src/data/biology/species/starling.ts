import type { BirdContent } from "../types";
import * as C from "../common";

const name = "Starling";
const b: BirdContent = {
  slug: "starling", name, sci: "Sturnus vulgaris", family: "Sturnidae", familyCommon: "starlings", order: "Passeriformes",
  intro: "The starling is best known for squabbling at bird feeders and for the huge winter flocks that form dancing murmurations. Up close, the dark-looking bird is iridescent green, blue and purple [[bto-starling]]. It is now Red listed after a steep decline [[bto-starling]].",
  sections: {
    anatomy: [
      C.anatomyGeneral(name),
      "Starlings weigh about 85 g and are stocky, with a very pointed beak that is yellow in the breeding season and goes black in winter [[bto-starling|rspb-starling]]. That beak is a probe: starlings feed mainly on soil invertebrates, especially cranefly larvae and worms in short grass [[bto-starling|rspb-starling]].",
      C.musclesGeneral,
    ],
    evolution: [C.evoPasserine(name), "Starlings form their own family, Sturnidae."],
    feathers: [
      C.featherGeneral,
      "Breeding plumage is glossy and iridescent, green and purple, looking black from a distance. In winter the fresh feathers have bright white tips, so the bird looks spotted with silver. Juveniles start grey-brown and quickly gain spotted winter plumage [[bto-starling|rspb-starling]].",
      C.moultResident(name),
    ],
    feeding: ["Starlings eat a variety of food, but favour cranefly larvae (leatherjackets) and worms probed out of short grass, and they also visit garden feeders [[rspb-starling|bto-starling]]. " + C.digestionGeneral],
    communication: [
      "Starlings are fantastic mimics. Their song is full of the calls of other birds and even machines, including phone ringtones, sirens and car alarms [[bto-starling|rspb-starling]].",
      C.syrinxGeneral + " " + C.breathingGeneral,
    ],
    migration: ["Starlings are resident in the UK all year, but numbers swell in winter as birds arrive from northern and central Europe and Scandinavia, leaving again in spring [[rspb-starling]]."],
    behaviour: [
      "Murmurations of hundreds or thousands of starlings gather over roosts such as reedbeds and piers at dusk in winter [[rspb-starling]]. Field measurements of starling flocks in Rome found that each bird keeps track of about six or seven nearest neighbours, regardless of how far away they are, which helps the flock hold together as it twists [[ballerini2008]].",
    ],
    habitats: [
      "Starlings are most frequent in towns and villages and often nest in house eaves [[bto-starling]]. They are found across Britain and Ireland except the highest peaks [[bto-starling]].",
      "The UK holds about 1.8 million pairs, but numbers fell by 61% between 1995 and 2024 [[bto-starling]].",
    ],
    development: [
      C.altricialGeneral + " Starling chicks are altricial and fledge at 19 to 21.5 days [[bto-starling]].",
      "Starlings typically breed at two years old and live about five years. The oldest ringed starling reached 17 years and 7 months [[bto-starling]].",
    ],
  },
  reproduction: {
    mating: ["Starlings nest close to people, often under roofs [[bto-starling]]. " + C.reproGeneral],
    courtship: ["Starlings often nest in house eaves, where their mimicry-filled song can be fully appreciated [[bto-starling]]."],
    eggs: ["The usual clutch is four or five eggs, first laid on average around 19 April. Unlike many songbirds, both male and female share the 12 to 15 days of incubation [[bto-starling]]. " + C.eggGeneral],
    nesting: ["Starlings nest in holes, frequently in the eaves of houses [[bto-starling]]."],
    hatching: ["Chicks hatch after about two weeks, helpless and downy [[bto-starling]]."],
    care: ["Starlings raise one or two broods a year, and the young leave at about three weeks old [[bto-starling]]."],
  },
  notes: {
    skeleton: { premaxilla: "Long and pointed: a probe for leatherjackets and worms in short grass [[rspb-starling]]." },
    respiratory: { syrinx: "The starling's syrinx can copy other birds, phones, sirens and car alarms [[rspb-starling]]." },
  },
};
export default b;

import type { BirdContent } from "../types";
import * as C from "../common";

const name = "Buzzard";
const b: BirdContent = {
  slug: "buzzard", name, sci: "Buteo buteo", family: "Accipitridae", familyCommon: "hawks, kites and eagles", order: "Accipitriformes",
  intro: "Now the most common and widespread bird of prey in the UK, the buzzard is often seen on a roadside fence post or soaring over open country [[rspb-buzzard|bto-buzzard]]. Its population has made a remarkable recovery since a low point in the mid-1900s [[bto-buzzard]].",
  sections: {
    anatomy: [
      C.anatomyGeneral(name),
      "Buzzards are quite large, with broad, rounded wings and a short neck and tail [[rspb-buzzard]]. The average weight of birds measured by ringers is about 830 g, with a wide range from 620 g to over 1.2 kg [[bto-buzzard]].",
      C.musclesGeneral,
    ],
    evolution: ["The buzzard belongs to the hawk, kite and eagle family, Accipitridae. Genome-scale family trees put hawks and eagles, owls, woodpeckers and kingfishers together on one major branch of the land birds, separate from the branch that holds falcons, parrots and passerines [[jarvis2014|prum2015]]."],
    feathers: [C.featherGeneral, "Broad, rounded wings suit soaring on thermals; buzzards often hold their wings in a shallow 'V' as they soar [[rspb-buzzard]]."],
    feeding: [
      "Buzzards take whatever prey is locally abundant: rabbits and small mammals, birds, amphibians, larger insects and even earthworms, which they hunt on foot [[bto-buzzard]]. They also eat carrion, including roadkill [[rspb-buzzard]]. " + C.digestionGeneral,
    ],
    communication: ["The buzzard's mournful, mewing call could be mistaken for a cat, and is often given while soaring [[rspb-buzzard]]. " + C.syrinxGeneral, C.breathingGeneral],
    migration: ["Neither the BTO nor the RSPB page describes our buzzards as migrants. Two different species do travel here: the rough-legged buzzard is a winter visitor from Fennoscandia, and the honey buzzard is a rare summer visitor [[rspb-buzzard]]."],
    behaviour: ["Buzzards soar on thermals high above woods, open countryside and even motorways, looking for prey, and they often perch on fence posts and trees [[rspb-buzzard|bto-buzzard]]."],
    habitats: [
      "Buzzards may turn up almost anywhere in Britain and the eastern half of Ireland, except in towns and on the highest peaks [[bto-buzzard]], nesting in tall trees and on crags [[rspb-buzzard]].",
      "The UK holds about 63,000 pairs, 76% more than in 1995 [[bto-buzzard]].",
    ],
    development: [
      C.altricialGeneral + " Buzzard chicks are altricial and downy and stay in the nest for 44 to 52 days [[bto-buzzard]].",
      "Buzzards usually breed at three years old and typically live about 12 years. The oldest ringed buzzard reached over 30 [[bto-buzzard]].",
    ],
  },
  reproduction: {
    mating: ["Buzzards breed as pairs and reuse the same nest site each year [[rspb-buzzard]]. " + C.reproGeneral],
    courtship: ["Buzzards begin nesting in April, often returning to the same site [[rspb-buzzard]]."],
    eggs: ["The usual clutch is two or three eggs, incubated for about 34 days, mainly by the female [[bto-buzzard]]. " + C.eggGeneral],
    nesting: ["Buzzards build stick nests lined with moss and bracken in tall trees or crags, and add material to the same nest year after year [[rspb-buzzard]]."],
    hatching: ["Chicks hatch downy but helpless [[bto-buzzard]]."],
    care: ["Both adults incubate and feed the chicks [[rspb-buzzard]], and buzzards raise one brood a year [[bto-buzzard]]."],
  },
  notes: { wing: { primaries: "Broad, rounded buzzard wings, often held in a shallow 'V' when soaring [[rspb-buzzard]]." } },
};
export default b;

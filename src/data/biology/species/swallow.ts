import type { BirdContent } from "../types";
import * as C from "../common";

const name = "Swallow";
const b: BirdContent = {
  slug: "swallow", name, sci: "Hirundo rustica", family: "Hirundinidae", familyCommon: "swallows and martins", order: "Passeriformes",
  intro: "An early spring swallow, with its long forked tail, red throat and white belly, means summer is on the way. Many of our swallows spend the winter in South Africa [[bto-swallow]].",
  sections: {
    anatomy: [C.anatomyGeneral(name), "A swallow weighs about 20 g [[bto-swallow]]. Unlike swifts, swallows perch, often on overhead wires [[rspb-swallow]].", C.musclesGeneral],
    evolution: [C.evoPasserine(name), "Swallows are songbirds in the family Hirundinidae, with the house martin and sand martin. Their likeness to swifts comes from a similar aerial lifestyle, not a close relationship [[rspb-swallow|jarvis2014]]."],
    feathers: [C.featherGeneral, "Swallows have a long, forked tail, red throat and white belly [[bto-swallow]].", C.moultMigrant(name)],
    feeding: ["Swallows fly at speed just above grassland, snatching insects [[bto-swallow]], and prefer open countryside where flying insects are plentiful [[rspb-swallow]]. " + C.digestionGeneral],
    communication: ["Swallows have twittering, trilling calls quite unlike the screams of swifts [[rspb-swallow]]. " + C.syrinxGeneral, C.breathingGeneral],
    migration: [
      "The first swallows arrive in March and stay into October; many winter in South Africa, and a few have tried to overwinter in the UK [[bto-swallow]]. Migrating swallows cover more than 320 km (200 miles) a day at about 27 to 35 km/h (17 to 22 mph) [[rspb-swallow]].",
      "People once believed swallows spent the winter at the bottom of ponds [[rspb-swallow]]. Their numbers are linked to rainfall in the western Sahel before their spring passage through West Africa [[bto-swallow]].",
    ],
    behaviour: ["Before leaving in autumn, swallows gather in large groups on wires and in reedbeds [[rspb-swallow]]."],
    habitats: ["Swallows are found across Britain and Ireland, most often in villages and on pasture farmland [[bto-swallow]].", "There are about 705,000 territories in the UK, down 23% between 1995 and 2024 [[bto-swallow]]."],
    development: [C.altricialGeneral + " Swallow chicks hatch helpless and downy and fledge at 20 to 22 days [[bto-swallow]].", "Swallows usually breed at one year old and typically live about two years; the oldest ringed swallow reached 11 [[bto-swallow]]."],
  },
  reproduction: {
    mating: ["Swallows breed in territories, about 705,000 in the UK [[bto-swallow]]. " + C.reproGeneral],
    courtship: ["After returning from Africa in spring, swallows settle around barns and outbuildings [[rspb-swallow|bto-swallow]]."],
    eggs: ["The usual clutch is four or five eggs, incubated mainly by the female for 16 to 18 days. The average first-egg date is 5 June [[bto-swallow]]. " + C.eggGeneral],
    nesting: ["Swallows nest in barns, sheds and other outbuildings, building cup-shaped nests from mud [[rspb-swallow]]."],
    hatching: ["Chicks hatch helpless and downy [[bto-swallow]]."],
    care: ["Swallows usually raise two broods a year [[bto-swallow]]."],
  },
};
export default b;

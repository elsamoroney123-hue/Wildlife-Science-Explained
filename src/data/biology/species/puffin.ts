import type { BirdContent } from "../types";
import * as C from "../common";

const name = "Puffin";
const b: BirdContent = {
  slug: "puffin", name, sci: "Fratercula arctica", family: "Alcidae", familyCommon: "auks", order: "Charadriiformes",
  intro: "The most familiar and charismatic of our breeding auks, the puffin is also the most localised in its British range [[bto-puffin]]. The UK holds about 9% of Europe's puffins, and the species is globally Vulnerable [[rspb-puffin]].",
  sections: {
    anatomy: [C.anatomyGeneral(name), "Puffins weigh about 387 g [[bto-puffin]].", C.musclesGeneral],
    evolution: ["The puffin belongs to the Charadriiformes, the large order of shorebirds that also includes gulls and auks, which genome-scale studies confirm as one natural group [[jarvis2014|prum2015]]."],
    feathers: [C.featherGeneral, "Outside the breeding season puffins switch to a greyscale plumage, rarely seen because they are far out at sea [[rspb-puffin]].", "Like all birds, puffins replace worn feathers by moulting."],
    feeding: ["In the southern part of their range, including the UK, sandeels are a staple food [[rspb-puffin]]. In 2024 the UK banned industrial sandeel fishing in the English North Sea and all Scottish waters, a lifeline for puffins and other seabirds [[rspb-puffin]]. " + C.digestionGeneral],
    communication: [C.syrinxGeneral, C.breathingGeneral],
    migration: ["Puffins leave their cliffs quickly after breeding and spend the winter at sea [[bto-puffin]]. Ringing suggests a huge winter range over the eastern Atlantic, south to north-west Africa, with some birds entering the Mediterranean [[bto-puffin]]; others stay in the North Sea [[rspb-puffin]]."],
    behaviour: ["Puffins dig their own burrows or take over burrows from rabbits or Manx shearwaters [[bto-puffin]]."],
    habitats: ["Puffins breed on islands and sea cliffs around UK coasts [[rspb-puffin]], in burrows on short grassy slopes above cliffs [[bto-puffin]].", "The UK held about 580,000 pairs at the last full census around 2000 [[bto-puffin]]."],
    development: [C.altricialGeneral + " The BTO classes puffin chicks as altricial and downy; they stay in the burrow for 34 to 44 days [[bto-puffin]].", "Puffins live long and start late: they typically breed at five years old and live about 18 years. The oldest ringed puffin reached 42 [[bto-puffin]]."],
  },
  reproduction: {
    mating: ["Puffins breed in colonies on islands and cliffs [[rspb-puffin|bto-puffin]]. " + C.reproGeneral],
    courtship: ["Puffins come ashore only to breed, using burrows on grassy cliff-top slopes, and leave quickly once breeding is over [[bto-puffin]]."],
    eggs: ["A puffin lays a single egg, incubated mainly by the female for 36 to 43 days [[bto-puffin]]. " + C.eggGeneral],
    nesting: ["The nest is at the end of a burrow, dug by the puffins or taken over from rabbits or shearwaters [[bto-puffin]]."],
    hatching: ["The single chick hatches downy in the safety of the burrow [[bto-puffin]]."],
    care: ["Puffins raise one chick a year, so each breeding attempt matters, and a good supply of sandeels is vital [[bto-puffin|rspb-puffin]]."],
  },
};
export default b;

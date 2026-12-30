import type { BirdContent } from "../types";
import * as C from "../common";

const name = "Swift";
const b: BirdContent = {
  slug: "swift", name, sci: "Apus apus", family: "Apodidae", familyCommon: "swifts", order: "Apodiformes",
  intro: "Sleeping, eating, bathing and even mating on the wing, swifts rarely touch the ground [[rspb-swift]]. Their scythe-winged silhouettes and screaming calls arrive in early May and seem to bring the summer with them [[bto-swift]].",
  sections: {
    anatomy: [C.anatomyGeneral(name), "A swift weighs about 40 g but has long wings, averaging 175 mm from wrist to tip [[bto-swift]]. It usually lands only to nest, and you will never see one perched on a wire like a swallow [[rspb-swift]].", C.musclesGeneral],
    evolution: [
      "Despite looking like swallows, swifts are not songbirds. Their closest relatives are hummingbirds, and both sit in a group with nightjars [[jarvis2014|prum2015]].",
      "A 50-million-year-old fossil from Wyoming, Eocypselus rowei, preserved its feathers, showing a wing shape between that of modern swifts and hummingbirds [[ksepka2013]].",
    ],
    feathers: [C.featherGeneral, "Swifts spend almost their entire lives in flight [[rspb-swift]]."],
    feeding: ["Swifts catch small flying invertebrates high in the sky, for themselves and their chicks [[rspb-swift]]. A decline in insect food is a likely cause of their losses [[bto-swift]]. " + C.digestionGeneral],
    communication: ["Screaming parties of swifts racing around rooftops are a summer sound [[bto-swift|rspb-swift]]. " + C.syrinxGeneral, C.breathingGeneral],
    migration: [
      "Swifts winter in Africa, migrating more than 9,700 km (6,000 miles) each way and refuelling in places like Portugal and France. They leave the UK from early August [[rspb-swift]].",
      "Tracking with tiny data loggers showed that swifts can stay airborne for about ten months of the year outside the breeding season, and some individuals never landed at all [[hedenstrom2016]].",
    ],
    behaviour: ["Nesting swifts zoom around buildings at roof level [[rspb-swift]]. Swifts are the long-distance migrant most tied to people, nesting in our buildings [[bto-swift]]."],
    habitats: ["Swifts breed across the UK, most numerously in the south and east, and nest in towns and cities [[rspb-swift]].", "The UK holds about 59,000 pairs, but numbers fell 70% between 1995 and 2024. Likely causes include poor summer weather, fewer insects and loss of nest sites [[bto-swift]]."],
    development: [C.altricialGeneral + " Swift chicks hatch naked and helpless and take 37 to 56 days to fledge [[bto-swift]].", "Swifts typically breed at four years old and live about nine years; the oldest ringed swift was nearly 18 [[bto-swift]]."],
  },
  reproduction: {
    mating: ["Swifts even mate on the wing [[rspb-swift]]. " + C.reproGeneral],
    courtship: ["Pairs return to nest sites in buildings soon after arriving in May [[bto-swift|rspb-swift]]."],
    eggs: ["The usual clutch is two or three eggs, incubated for 18 to 24 days [[bto-swift]]. " + C.eggGeneral],
    nesting: ["Swifts nest in cavities in buildings, which is why the loss of nest sites hurts them [[bto-swift]]."],
    hatching: ["Chicks hatch naked and helpless [[bto-swift]]."],
    care: ["Swifts raise one brood a year, bringing insects caught in flight to the chicks [[bto-swift|rspb-swift]]."],
  },
  notes: { wing: { primaries: "Swifts' long, scythe-shaped wings carry them for months without landing [[hedenstrom2016]]." } },
};
export default b;

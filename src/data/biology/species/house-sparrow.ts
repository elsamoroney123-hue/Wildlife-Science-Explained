import type { BirdContent } from "../types";
import * as C from "../common";

const name = "House sparrow";
const b: BirdContent = {
  slug: "house-sparrow", name, sci: "Passer domesticus", family: "Passeridae", familyCommon: "Old World sparrows", order: "Passeriformes",
  intro: "House sparrows have lived alongside people for centuries, taking advantage of spilt grain and food scraps [[rspb-house-sparrow]]. Once everywhere, they have declined and have been on the UK Red List since 2002 [[bto-house-sparrow]].",
  sections: {
    anatomy: [
      C.anatomyGeneral(name),
      "A house sparrow weighs about 27 g [[bto-house-sparrow]]. Its bill deals mainly with seeds and grain, though it also takes insects in summer [[bto-house-sparrow|rspb-house-sparrow]].",
      C.musclesGeneral,
    ],
    evolution: [C.evoPasserine(name), "House sparrows belong to the Old World sparrow family, Passeridae, a separate family from the finches."],
    feathers: [
      C.featherGeneral,
      "Males have a grey head and black bib, while females and young are more uniformly brown [[bto-house-sparrow]]. House sparrows also famously take dust baths [[bto-house-sparrow]].",
      C.moultResident(name),
    ],
    feeding: [
      "House sparrows eat seeds, grains, insects and food scraps; at feeders they love millet, sunflower hearts and fat balls [[rspb-house-sparrow]]. In summer they forage for insects in hedgerows and meadows, as long as they do not have to fly far from their nests [[bto-house-sparrow]]. " + C.digestionGeneral,
    ],
    communication: [
      "The commonest call is a loud 'cheep cheep', and the song is simply that cheep repeated. Groups calling together from deep in a hedge make a chirpy chorus in spring, and a scolding 'chur' can be an alarm [[rspb-house-sparrow]].",
      C.syrinxGeneral + " " + C.breathingGeneral,
    ],
    migration: [
      "House sparrows are sedentary, and BTO ringing data suggest the distances they disperse fell between 1970 and 2010 [[bto-house-sparrow]]. They make only short local movements for food [[rspb-house-sparrow]].",
    ],
    behaviour: ["House sparrows are sociable colonial nesters, and the most common bird recorded in the RSPB's Big Garden Birdwatch [[bto-house-sparrow|rspb-house-sparrow]]."],
    habitats: [
      "House sparrows are tied to human buildings, in towns and villages alike [[bto-house-sparrow]], and are found all year throughout Britain and Ireland except the highest peaks [[bto-house-sparrow]].",
      "The UK has about 5.3 million pairs. Numbers fell 18% between 1995 and 2024; they are still dropping in England, while survey data suggest recent increases in Scotland, Wales and Northern Ireland [[bto-house-sparrow|rspb-house-sparrow]].",
    ],
    development: [
      C.altricialGeneral + " House sparrow chicks hatch altricial and naked, without down, and fledge at 14.5 to 17 days [[bto-house-sparrow]].",
      "They usually breed at one year old and typically live about three years; the oldest ringed bird reached 12 [[bto-house-sparrow]].",
    ],
  },
  reproduction: {
    mating: ["House sparrows nest in loose colonies, close to their neighbours [[bto-house-sparrow]]. " + C.reproGeneral],
    courtship: ["Their song builds in strength in spring and summer, when sparrows gather in bigger groups [[rspb-house-sparrow]]."],
    eggs: ["The usual clutch is four or five eggs. First clutches average around 14 May, later than most garden birds, and the female incubates for 12 to 15 days [[bto-house-sparrow]]. " + C.eggGeneral],
    nesting: ["House sparrows nest in cavities around buildings, such as roof spaces, eaves and wall gaps, and also in hedges and nest boxes [[rspb-house-sparrow]]. Their nests are untidy [[bto-house-sparrow]]."],
    hatching: ["Chicks hatch after about two weeks, naked and helpless [[bto-house-sparrow]]."],
    care: ["House sparrows can breed from spring to late summer, raising two or three broods and occasionally four [[bto-house-sparrow|rspb-house-sparrow]]."],
  },
  notes: { skeleton: { premaxilla: "The house sparrow's bill husks the seeds and grain it lives on [[rspb-house-sparrow]]." }, digestive: { gizzard: "Grinds the seeds and grain that make up much of the sparrow's diet [[rspb-house-sparrow]]." } },
};
export default b;

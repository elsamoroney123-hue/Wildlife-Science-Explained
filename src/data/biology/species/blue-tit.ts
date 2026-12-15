import type { BirdContent } from "../types";
import * as C from "../common";

const name = "Blue tit";
const b: BirdContent = {
  slug: "blue-tit", name, sci: "Cyanistes caeruleus", family: "Paridae", familyCommon: "tits", order: "Passeriformes",
  intro: "A colourful little bird and a garden favourite, the blue tit is also common in woodland, hedgerows and parks [[bto-blue-tit]]. To us the sexes look almost alike, but in ultraviolet light, which blue tits can see, they are clearly different [[hunt1998]].",
  sections: {
    anatomy: [
      C.anatomyGeneral(name),
      "A blue tit weighs just under 11 g [[bto-blue-tit]]. Its very short, thin black beak is ideal for picking tiny insects off leaves and nibbling nuts, and it clings confidently to feeders [[rspb-blue-tit]].",
      C.musclesGeneral,
    ],
    evolution: [C.evoPasserine(name), "Blue tits belong to the tit family, Paridae, alongside the larger great tit [[rspb-blue-tit|rspb-great-tit]]."],
    feathers: [
      C.featherGeneral,
      "The plumage is a mix of blue, yellow, white and green, with a blue cap, a white face and a black eye stripe. On average males are slightly brighter than females [[bto-blue-tit|rspb-blue-tit]].",
      "The real difference is invisible to us. The blue crown reflects strongly in ultraviolet, and males and females differ in UV [[hunt1998]]. In one study, birds also tended to pair with partners of similar UV crown colour [[andersson1998]].",
      C.moultResident(name),
    ],
    feeding: [
      "Blue tits eat insects, caterpillars, seeds and berries, and enjoy peanuts and sunflower seeds at feeders [[rspb-blue-tit]]. " + C.digestionGeneral,
      "Caterpillars are the key food for chicks. In oak woodland, tits time their breeding so that the hungriest nestling stage matches the short spring peak of caterpillars [[perrins1991]].",
    ],
    communication: [
      "The song is a bright 'tsee tsee tsee', and the alarm is an angry churring. In spring and summer blue tits use their voices to defend territories and attract a mate, and in winter flocks they keep in touch with contact calls [[rspb-blue-tit]].",
      C.syrinxGeneral + " " + C.breathingGeneral,
    ],
    migration: ["Most blue tits stay in the UK all year and do not migrate, although some move around in autumn and winter [[rspb-blue-tit]]."],
    behaviour: [
      "In winter, family flocks join other tits to search for food, often in mixed flocks [[bto-blue-tit|rspb-blue-tit]]. Birds come and go so quickly that a garden with four or five blue tits at a feeder at any one time may be feeding 20 or more [[rspb-blue-tit]].",
    ],
    habitats: [
      "Blue tits are most frequent in broadleaved woodland and also common on farmland and in villages and towns. They breed everywhere in Britain and Ireland except the Northern Isles and parts of the Hebrides [[bto-blue-tit]].",
      "There are about 3.4 million territories in the UK, 20% more than in 1967, though numbers have dipped slightly since around 2008 [[bto-blue-tit]].",
    ],
    development: [
      C.altricialGeneral + " Blue tit chicks are altricial and stay in the nest for 18 to 21 days [[bto-blue-tit]].",
      "Blue tits breed at one year old and live about three years on average, although many die in their first winter [[bto-blue-tit|rspb-blue-tit]]. The oldest ringed bird was nearly 10 [[bto-blue-tit]].",
    ],
  },
  reproduction: {
    mating: ["Blue tits pair up in spring and defend territories with song [[rspb-blue-tit]]. " + C.reproGeneral],
    courtship: ["Ultraviolet colour seems to matter in mate choice: birds with similar UV crown colour tend to pair up [[andersson1998]]."],
    eggs: ["Blue tits lay famously large clutches: typically eight to ten eggs, and up to 16 have been recorded [[bto-blue-tit|rspb-blue-tit]]. First clutches start on average around 26 April, and the female incubates for 13 to 14 days [[bto-blue-tit]]. " + C.eggGeneral],
    nesting: ["Blue tits nest in tree holes, nest boxes and other small cavities, lined with moss, grass, feathers and hair. The female builds the nest with little help from her partner [[rspb-blue-tit]]."],
    hatching: ["The whole clutch hatches after about two weeks, and the parents then face a lot of hungry beaks [[bto-blue-tit|rspb-blue-tit]]."],
    care: ["Blue tits usually raise one brood a year, occasionally two, nesting between April and June [[bto-blue-tit|rspb-blue-tit]]. Timing that brood to the caterpillar peak is crucial [[perrins1991]]."],
  },
  notes: {
    skeleton: { premaxilla: "The blue tit's beak is very short and thin, ideal for tiny insects and nibbling nuts [[rspb-blue-tit]]." },
    digestive: { gizzard: "Handles caterpillars in spring and tougher seeds and nuts in winter [[rspb-blue-tit]]." },
    feather: { contour: "Blue crown feathers reflect ultraviolet light, which blue tits can see and we cannot [[hunt1998]]." },
  },
};
export default b;

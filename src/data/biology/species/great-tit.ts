import type { BirdContent } from "../types";
import * as C from "../common";

const name = "Great tit";
const b: BirdContent = {
  slug: "great-tit", name, sci: "Parus major", family: "Paridae", familyCommon: "tits", order: "Passeriformes",
  intro: "The great tit is the largest UK tit: a woodland bird that has adapted readily to gardens, with a glossy black head, white cheeks and a famous 'teacher-teacher' song [[rspb-great-tit]]. Great tits in Wytham Woods, just outside Oxford, are among the most studied wild birds on Earth [[charmantier2008]].",
  sections: {
    anatomy: [
      C.anatomyGeneral(name),
      "A great tit weighs about 18.6 g, heavier than a robin [[bto-great-tit]]. Its long, thin beak suits pecking at peanuts and picking insects from bark and leaves [[rspb-great-tit]].",
      C.musclesGeneral,
    ],
    evolution: [C.evoPasserine(name), "Great tits are in the tit family, Paridae, with blue tits [[rspb-great-tit]]."],
    feathers: [
      C.featherGeneral,
      "Great tits have a black cap, a green back and a bright yellow belly with a black stripe down the middle. The sexes are similar, but the male's stripe is broader and bolder [[bto-great-tit|rspb-great-tit]].",
      C.moultResident(name),
    ],
    feeding: [
      "Great tits eat mainly insects, especially caterpillars in summer, and switch to more seeds, fruits and nuts in autumn and winter [[rspb-great-tit]]. " + C.digestionGeneral,
      "Long-term ringing at Wytham Woods showed that great tits have shifted their egg-laying about two weeks earlier over the past half-century, keeping pace with an earlier caterpillar peak as springs warmed [[charmantier2008]].",
    ],
    communication: [
      "Great tits have more than 40 songs and calls, all with a metallic, ringing quality, from the easy 'tee-cher, tee-cher' to tricky trills. A common call is a repeated 'chink' [[rspb-great-tit|bto-great-tit]].",
      C.syrinxGeneral + " " + C.breathingGeneral,
    ],
    migration: [
      "Great tits are found across Britain and Ireland except some northern and western Scottish islands [[bto-great-tit]]. Rather than long migrations, the seasonal change you notice is social: in winter they join blue tits and others in roaming flocks that scour gardens and countryside for food [[rspb-great-tit]].",
    ],
    behaviour: [
      "Great tits can be quite aggressive at bird tables, chasing off smaller tits [[rspb-great-tit]]. Their timing is flexible too: individual females adjust when they lay to the temperature of each spring, which is why the Wytham population has tracked climate change so well [[charmantier2008]].",
    ],
    habitats: [
      "Outside towns, great tits are mainly birds of scrub and broadleaved woodland, and they nest in tree holes [[bto-great-tit|rspb-great-tit]]. They are most frequent in deciduous woods and common in villages [[bto-great-tit]].",
      "The UK has about 2.4 million territories, 67% more than in 1967, with numbers stable since about 2010 [[bto-great-tit]].",
    ],
    development: [
      C.altricialGeneral + " Great tit chicks are altricial and fledge at 18 to 21 days [[bto-great-tit]].",
      "Great tits usually breed at one year old and typically live about three years. The oldest ringed great tit was over 10 [[bto-great-tit]].",
    ],
  },
  reproduction: {
    mating: ["Great tits breed in territories, counted by the BTO at about 2.4 million in the UK [[bto-great-tit]]. " + C.reproGeneral],
    courtship: ["In spring the repeated 'teacher-teacher-teacher' song rings through woodland as males proclaim their territories [[bto-great-tit]]. The male's black breast stripe is bolder than the female's [[bto-great-tit]]."],
    eggs: ["The usual clutch is seven to nine eggs, with first clutches on average around 26 April, and the female incubates for 13 to 14 days [[bto-great-tit]]. " + C.eggGeneral],
    nesting: ["Great tits nest in holes in tree trunks and take readily to nest boxes, which is what made long-term studies like Wytham possible [[rspb-great-tit|bto-great-tit|charmantier2008]]."],
    hatching: ["Chicks hatch after about two weeks, timed in a good year to meet the caterpillar peak [[bto-great-tit|perrins1991]]."],
    care: ["Great tits lay one clutch a year, sometimes two [[bto-great-tit]]. Caterpillars are the main food for the young, which is why matching breeding to the caterpillar peak matters so much [[perrins1991|charmantier2008]]."],
  },
  notes: { digestive: { gizzard: "Grinds caterpillars in summer and seeds and nuts in winter [[rspb-great-tit]]." } },
};
export default b;

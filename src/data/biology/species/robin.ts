import type { BirdContent } from "../types";
import * as C from "../common";

const name = "Robin";
const b: BirdContent = {
  slug: "robin",
  name,
  sci: "Erithacus rubecula",
  family: "Muscicapidae",
  familyCommon: "Old World flycatchers and chats",
  order: "Passeriformes",
  intro:
    "The robin's red breast and its habit of living close to people make it one of the most familiar birds in Britain and Ireland [[bto-robin]]. Behind the Christmas-card image is a tough, fiercely territorial songbird that sings almost all year and can find its way using the Earth's magnetic field [[rspb-robin|wiltschko1972]].",
  sections: {
    anatomy: [
      C.anatomyGeneral(name),
      "A robin weighs about 19 g [[bto-robin]]. It is famous for following gardeners to snatch worms and grubs from freshly turned soil [[rspb-robin]].",
      C.musclesGeneral,
    ],
    evolution: [
      C.evoPasserine(name),
      "Within the passerines, the RSPB groups the robin with the Old World flycatchers and chats [[rspb-robin]]. The male redstart, another member of the family, also has a red breast, and the speckled young of the two species are easily confused [[rspb-robin]].",
    ],
    feathers: [
      C.featherGeneral,
      "Males and females look the same, with the orange-red face and breast, brown upperparts and pale belly. Young robins have no red at all and are spotted with golden brown [[rspb-robin]].",
      C.moultResident(name) + " The RSPB notes that robins go quiet while moulting in July and August [[rspb-robin]].",
    ],
    feeding: [
      "Robins eat insects, worms, spiders and other small invertebrates, plus berries and fruit, and will come to gardens for mealworms and suet [[rspb-robin]]. " + C.digestionGeneral,
      "Their hunting style is to watch from a low perch, drop to the ground, grab, and return. In cold weather several robins may share a bird table, each still trying to defend the food it has found [[bto-robin]].",
    ],
    communication: [
      "Robins are one of only a few UK birds that sing throughout the year, and they keep singing through winter to defend their territories [[rspb-robin]]. The song is a run of short, gushing phrases of two to four seconds, each a little different, broken by sudden pauses. They will even sing at night next to street lights, and the alarm call is a hard, urgent ticking [[rspb-robin]].",
      C.syrinxGeneral + " " + C.breathingGeneral,
    ],
    migration: [
      "Most British robins stay put all year, but the robin is also a migrant visitor: birds from northern and eastern Europe arrive in winter and swell the numbers [[bto-robin]].",
      "European robins were the first birds shown to use a magnetic compass. In the 1970s, caged migratory robins oriented in the right seasonal direction using the Earth's magnetic field alone [[wiltschko1972]]. Fifty years later, a protein from the robin's eye, cryptochrome 4, was shown in the lab to be sensitive to magnetic fields, making it a leading candidate for how they sense it [[xu2021]].",
    ],
    behaviour: [
      "Robins are aggressively territorial, especially around the breeding season, and male robins will defend their patch sometimes to the death [[rspb-robin]]. Their song is their main weapon for keeping rivals out over winter [[rspb-robin]].",
      "At the same time, they are bold around people, which is why a robin will perch on a fence post or the handle of a garden spade a few metres from you [[rspb-robin]].",
    ],
    habitats: [
      "Robins breed in 94% of all 10 km squares in Britain and Ireland and are absent only from some Scottish islands and exposed uplands. They are most frequent in deciduous woodland, but also common in scrub, farmland, villages, towns and conifer woods, and densities are highest in Ireland and southern England [[bto-robin]].",
      "The UK breeding population is around 7.4 million territories and rose by 57% between 1967 and 2024, though numbers dip after hard winters [[bto-robin]].",
    ],
    development: [
      C.altricialGeneral + " Robins are firmly altricial: the chicks hatch with only a little down and fledge after about 12.5 to 16 days [[bto-robin]].",
      "Robins usually breed when they are one year old, and a typical robin lives only about two years. The oldest ringed robin on record reached 8 years and 4 months [[bto-robin]].",
    ],
  },
  reproduction: {
    mating: [
      "Robins breed as territorial pairs: the BTO counts the UK population in territories, about 7.4 million of them [[bto-robin]]. " + C.reproGeneral,
    ],
    courtship: [
      "Song does double duty: it warns rivals off and attracts a mate, which is why the dawn chorus is so loud in spring [[rspb-robin]].",
    ],
    eggs: [
      "Robins usually lay four or five eggs, with first clutches on average around 18 April. The female incubates alone for about 14 to 16 days [[bto-robin]]. " + C.eggGeneral,
    ],
    nesting: [
      "Robins nest in hollows in banks, walls and dense plants, and are famous for odd sites: plant pots, car bonnets and even a plane engine have all been used [[rspb-robin]]. They prefer an open-fronted nest box to one with a small hole [[rspb-robin]].",
    ],
    hatching: [
      "The chicks hatch after around two weeks of incubation, helpless and with only a little down [[bto-robin]].",
    ],
    care: [
      "The chicks leave the nest at 12.5 to 16 days old, and juveniles stay speckled brown, without the red breast, until their first moult [[rspb-robin]]. Robins usually raise two broods a year and occasionally three [[bto-robin]].",
    ],
  },
  notes: {
    skeleton: {
      tarsometatarsus: "Robins hop rather than walk, and this long, slim bone works as an extra leg segment for quick hops and pounces on prey [[rspb-robin]].",
    },
    respiratory: {
      syrinx: "Robins sing almost all year, apart from a quiet spell during their July to August moult [[rspb-robin]].",
    },
    digestive: {
      gizzard: "Grinds hard insect parts and the seeds of berries the robin eats in autumn and winter [[rspb-robin]].",
    },
  },
};
export default b;

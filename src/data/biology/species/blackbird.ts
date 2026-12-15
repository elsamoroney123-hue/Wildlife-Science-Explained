import type { BirdContent } from "../types";
import * as C from "../common";

const name = "Blackbird";
const b: BirdContent = {
  slug: "blackbird", name, sci: "Turdus merula", family: "Turdidae", familyCommon: "thrushes", order: "Passeriformes",
  intro: "The blackbird is one of the commonest and most familiar birds in Britain and Ireland, numerous in gardens and found almost everywhere apart from the highest ground. Its fluting, melodic song from a high perch is one of the sounds of a summer evening [[bto-blackbird]].",
  sections: {
    anatomy: [
      C.anatomyGeneral(name),
      "At around 100 g, a blackbird weighs about five times as much as a robin [[bto-blackbird|bto-robin]]. It is built for life on the ground: it forages by turning over leaf litter and probing the soil with its bill [[bto-blackbird]].",
      C.musclesGeneral,
    ],
    evolution: [
      C.evoPasserine(name),
      "The blackbird belongs to the thrush family, Turdidae. A close relative, the ring ouzel, takes its place on high ground and was once known as the 'mountain blackbird' [[rspb-blackbird]].",
    ],
    feathers: [
      C.featherGeneral,
      "Blackbirds show clear sexual dimorphism, meaning the sexes look different. Males are all black with a bright orange-yellow bill and a yellow ring around the eye, while females are brown, often spotted and streaked on the breast, with a bill that ranges from brown to yellow. Juveniles are brown too [[rspb-blackbird]].",
      C.moultResident(name),
    ],
    feeding: [
      "Blackbirds are almost entirely ground feeders, eating worms, insects, berries and fruit [[rspb-blackbird]], and they readily use flat feeders and bird tables [[bto-blackbird]]. " + C.digestionGeneral,
    ],
    communication: [
      "The song is a rich, varied run of phrases, heard all year but most often from March to June, usually from a treetop or a roof. The alarm is completely different: an explosive rattle of urgent 'chuks' and high 'chinks' when a cat or other danger appears [[rspb-blackbird]].",
      C.syrinxGeneral + " " + C.breathingGeneral,
    ],
    migration: [
      "Most UK blackbirds stay all year, although some northern birds move south in winter. Each autumn the UK population rises sharply as huge numbers arrive from northern Europe to spend the milder winter here [[rspb-blackbird]].",
    ],
    behaviour: [
      "Blackbirds are one of the best-studied examples of birds adapting to cities. In a German study, blackbirds hand-raised from urban and forest nests under identical conditions still differed: the city birds had a weaker hormonal stress response, suggesting that life in cities has changed their physiology [[partecke2006]].",
    ],
    habitats: [
      "Blackbirds are most frequent in villages and towns, but also common in scrub, farmland and broadleaved woodland [[bto-blackbird]], from gardens and parks to hedgerows and coastal scrub [[rspb-blackbird]].",
      "The UK holds about 5.1 million pairs. The long-term trend is down 21% since 1967, and numbers have recently fallen sharply in and around London [[bto-blackbird]].",
    ],
    development: [
      C.altricialGeneral + " Blackbird chicks are altricial and leave the nest at 13.5 to 16 days [[bto-blackbird]].",
      "Blackbirds usually breed at one year old and typically live about three years. The oldest ringed blackbird was over 15 years old [[bto-blackbird]].",
    ],
  },
  reproduction: {
    mating: ["Blackbirds breed as territorial pairs, with males singing from song posts high up [[rspb-blackbird]]. " + C.reproGeneral],
    courtship: ["Singing peaks in the breeding season from March to June, when males use song to defend territories and attract females [[rspb-blackbird]]."],
    eggs: ["The usual clutch is three or four eggs, with first clutches on average around 22 April, and the female incubates for 12 to 14 days [[bto-blackbird]]. " + C.eggGeneral],
    nesting: ["The nest is built almost entirely by the female, from twisted twigs glued together with mud, in bushes, hedges, trees and climbers, often close to the ground. She builds a new nest for each clutch, and the sturdy nests can survive into winter [[rspb-blackbird]]."],
    hatching: ["Chicks hatch after about two weeks, helpless and with a little down [[bto-blackbird]]."],
    care: ["Blackbirds nest from March to August and can raise several broods a year [[rspb-blackbird]]: typically two or three, and exceptionally five [[bto-blackbird]]."],
  },
  notes: {
    digestive: { gizzard: "Breaks down worms, beetles and the berries blackbirds eat in autumn and winter [[rspb-blackbird]]." },
    respiratory: { syrinx: "Produces the fluting song and the explosive 'chuk' alarm rattle [[rspb-blackbird]]." },
    skeleton: { tarsometatarsus: "Blackbirds feed almost entirely on the ground, running and hopping across lawns [[rspb-blackbird]]." },
  },
};
export default b;

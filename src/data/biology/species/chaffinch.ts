import type { BirdContent } from "../types";
import * as C from "../common";

const name = "Chaffinch";
const b: BirdContent = {
  slug: "chaffinch", name, sci: "Fringilla coelebs", family: "Fringillidae", familyCommon: "finches", order: "Passeriformes",
  intro: "The chaffinch is present all year in Britain and Ireland, and its song, descending the scale and ending with a flourish, is one of the most familiar sounds of spring [[bto-chaffinch]]. It is also the bird that taught scientists how songbirds learn to sing [[thorpe1958]].",
  sections: {
    anatomy: [
      C.anatomyGeneral(name),
      "A chaffinch weighs about 22 g and has a large, strong beak, perfect for crushing seeds and nuts [[bto-chaffinch|rspb-chaffinch]].",
      C.musclesGeneral,
    ],
    evolution: [C.evoPasserine(name), "Chaffinches belong to the finch family, Fringillidae, with goldfinches [[rspb-chaffinch]]."],
    feathers: [
      C.featherGeneral,
      "Males are pink, chestnut and blue-grey with bright white wing bars; females are less colourful [[bto-chaffinch]]. Their patterning camouflages them on the ground, and the white wing flashes and outer tail feathers show best in flight [[rspb-chaffinch]].",
      C.moultResident(name),
    ],
    feeding: [
      "Chaffinches favour invertebrates, especially caterpillars, in summer and switch to seeds and plant material in colder months [[rspb-chaffinch]]. They are shy at feeders, preferring to hop about underneath the bird table [[rspb-chaffinch]]. " + C.digestionGeneral,
    ],
    communication: [
      "The loud 'pink, pink' call is the most recognisable of its many calls [[rspb-chaffinch]]. In classic experiments, chaffinches raised without hearing adults sang abnormal songs, showing that young birds must learn the song by listening to adults during a sensitive period [[thorpe1958]].",
      C.syrinxGeneral + " " + C.breathingGeneral,
    ],
    migration: [
      "British chaffinches tend to stay within about 5 km [[rspb-chaffinch]], but large numbers of migrants arrive from Scandinavia between September and November and leave again between February and March [[rspb-chaffinch|bto-chaffinch]].",
    ],
    behaviour: [
      "Chaffinch numbers rose by about a third between 1970 and 2010 before falling sharply. BTO research links the decline to the disease trichomonosis, with the downturn greatest where the disease was most common [[bto-chaffinch]]. Reports of leg lesions, a different condition, rise in winter when continental chaffinches join ours [[bto-chaffinch]].",
    ],
    habitats: [
      "Chaffinches are most frequent in conifer woods and also common in scrub, farmland, villages and broadleaved woods [[bto-chaffinch]].",
      "There are about 5.1 million territories in the UK, but numbers are down 26% since 1967 [[bto-chaffinch]].",
    ],
    development: [
      C.altricialGeneral + " Chaffinch chicks are altricial and fledge at 13 to 15.5 days [[bto-chaffinch]].",
      "Chaffinches usually breed at one year old and live about three years. The oldest ringed bird was almost 14 [[bto-chaffinch]].",
    ],
  },
  reproduction: {
    mating: ["Chaffinches breed in territories, counted by the BTO at about 5.1 million [[bto-chaffinch]]. " + C.reproGeneral],
    courtship: ["The song is heard throughout the breeding season in spring [[bto-chaffinch|rspb-chaffinch]]."],
    eggs: ["The usual clutch is four or five eggs, first laid around 30 April, and the female incubates for 12 to 13 days [[bto-chaffinch]]. " + C.eggGeneral],
    nesting: ["Chaffinches nest in woodland, parkland and gardens, usually in the fork of a tree or tall bush, using lichen, cobwebs, moss and grass [[rspb-chaffinch]]."],
    hatching: ["Chicks hatch helpless and downy after less than two weeks [[bto-chaffinch]]."],
    care: ["Chaffinches typically raise one brood a year [[bto-chaffinch]], feeding the chicks on caterpillars and other invertebrates [[rspb-chaffinch]]."],
  },
  notes: {
    respiratory: { syrinx: "Young chaffinches have to hear adults to learn their full song [[thorpe1958]]." },
    skeleton: { premaxilla: "Large and strong: built for crushing seeds and nuts [[rspb-chaffinch]]." },
  },
};
export default b;

import type { BirdContent } from "../types";
import * as C from "../common";

const name = "Woodpigeon";
const b: BirdContent = {
  slug: "woodpigeon", name, sci: "Columba palumbus", family: "Columbidae", familyCommon: "pigeons and doves", order: "Columbiformes",
  intro: "All pinks and blue-greys, with a bright yellow eye and a red and yellow bill, the woodpigeon is one of the UK's commonest birds, with about five million breeding pairs [[bto-woodpigeon]]. Its cooing and the loud clatter of its wings on take-off are familiar sounds of woods and gardens [[rspb-woodpigeon]].",
  sections: {
    anatomy: [
      C.anatomyGeneral(name),
      "At about 500 g, a woodpigeon weighs about the same as a carrion crow and over 25 times as much as a robin [[bto-woodpigeon|bto-carrion-crow|bto-robin]]. Like other pigeons it has a large crop, a stretchy pouch in the throat where food is stored before digestion [[svihus2014]].",
      C.musclesGeneral,
    ],
    evolution: [
      "Pigeons and doves are an old, distinctive group, and two large genome-scale studies agree that their closest relatives are the sandgrouse and the mesites of Madagascar, but disagree on the next branch out: one links them with flamingos and grebes, the other with cuckoos, bustards and turacos [[jarvis2014|prum2015]]. That uncertainty is a good reminder that the bird family tree is still being worked out.",
    ],
    feathers: [C.featherGeneral, "Woodpigeons are pink and blue-grey [[bto-woodpigeon]], and their wings make a loud clatter when they fly off [[rspb-woodpigeon]].", "Like all birds, woodpigeons replace worn feathers by moulting."],
    feeding: [
      "Woodpigeons can live on green vegetation as well as seeds, unlike most seed-eating birds. The BTO links their big increase to the spread of oilseed rape and winter-sown cereals, which give them food through winter [[bto-woodpigeon]]. " + C.digestionGeneral,
    ],
    communication: ["The familiar soft cooing is the woodpigeon's song [[rspb-woodpigeon]]. " + C.syrinxGeneral, C.breathingGeneral],
    migration: [
      "Woodpigeons are resident and can be seen all year, but they do migrate [[rspb-woodpigeon]]. From late October through November, flocks sometimes tens of thousands strong fly high and south on clear days, and many thousands arrive in Iberia [[bto-woodpigeon]]. UK numbers are boosted in winter by continental birds [[rspb-woodpigeon]].",
    ],
    behaviour: ["Woodpigeons gather in large flocks, especially on farmland in winter and on migration [[bto-woodpigeon]]."],
    habitats: [
      "Typically a woodland bird, the woodpigeon has adapted to live alongside people, on farmland, parkland, grassland and lawns [[rspb-woodpigeon]]. It is most frequent in broadleaved woods and common in scrub, farmland, villages and towns [[bto-woodpigeon]].",
      "The UK has about 5.2 million pairs, up 152% since 1967, yet it is Amber listed [[bto-woodpigeon]].",
    ],
    development: [
      C.altricialGeneral + " Woodpigeon chicks (squabs) are altricial and stay in the nest for 33 to 34 days [[bto-woodpigeon]].",
      "Woodpigeons usually breed at one year old and typically live about three years; the oldest ringed bird reached 17 years and 8 months [[bto-woodpigeon]].",
    ],
  },
  reproduction: {
    mating: ["Woodpigeons breed in pairs, about five million of them in the UK [[bto-woodpigeon]]. " + C.reproGeneral],
    courtship: ["Cooing carries the breeding season, and woodpigeons can nest in any month, with the peak in summer [[bto-woodpigeon|rspb-woodpigeon]]."],
    eggs: ["A clutch is just two eggs, and both parents share the 17 days of incubation [[bto-woodpigeon]]. " + C.eggGeneral],
    nesting: ["Woodpigeons can nest at any time of year. As farming switched to autumn-sown cereals, more pairs began nesting in May and June [[bto-woodpigeon]]."],
    hatching: ["Squabs hatch helpless and downy [[bto-woodpigeon]]."],
    care: [
      "Pigeons feed their young on 'crop milk', a nutritious secretion produced by the lining of the parent's crop, which makes them one of very few bird groups that 'lactate' [[gillespie2011]]. Woodpigeons raise one or two broods a year [[bto-woodpigeon]].",
    ],
  },
  notes: {
    digestive: { crop: "In pigeons, the crop lining also makes 'crop milk' to feed the squabs [[gillespie2011]].", gizzard: "Grinds seeds and green leaves; woodpigeons can survive on greens in winter [[bto-woodpigeon]]." },
  },
};
export default b;

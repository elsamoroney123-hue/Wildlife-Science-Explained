import type { BirdContent } from "../types";
import * as C from "../common";

const name = "Red kite";
const b: BirdContent = {
  slug: "red-kite", name, sci: "Milvus milvus", family: "Accipitridae", familyCommon: "hawks, kites and eagles", order: "Accipitriformes",
  intro: "Persecuted almost to extinction in Britain, with a few pairs clinging on in Wales, the red kite has been transformed by a late 20th-century reintroduction programme [[bto-red-kite|rspb-red-kite]]. The Chilterns, right next to Oxfordshire, are now one of its strongholds [[bto-red-kite]].",
  sections: {
    anatomy: [
      C.anatomyGeneral(name),
      "Compared with many birds of prey, red kites have relatively weak talons, so they feed mainly on carrion rather than killing large prey [[rspb-red-kite]].",
      C.musclesGeneral,
    ],
    evolution: ["The red kite belongs to the hawk, kite and eagle family, Accipitridae. Genome-scale family trees put hawks and eagles, owls, woodpeckers and kingfishers together on one major branch of the land birds, separate from the branch that holds falcons, parrots and passerines [[jarvis2014|prum2015]]."],
    feathers: [
      C.featherGeneral,
      "Red kites are rich reddish-brown, with white and dark brown in the wings and a long, deeply forked tail [[bto-red-kite|rspb-red-kite]].",
    ],
    feeding: ["Red kites mainly eat carrion, often soaring over roads for roadkill, but also take worms, small mammals and birds [[rspb-red-kite]]. In Shakespeare's day they cleaned up city streets, scavenging scraps of meat [[rspb-red-kite]]. " + C.digestionGeneral],
    communication: ["Listen for the high, whistling 'peee-eooo-eooo' call [[rspb-red-kite]]. " + C.syrinxGeneral, C.breathingGeneral],
    migration: ["Most UK red kites are resident, although some younger birds move around [[rspb-red-kite]]."],
    behaviour: ["Red kites soar when looking for food and circle over major roads, farmland and woodland, even next to big cities such as Gateshead [[rspb-red-kite|bto-red-kite]]. Some collect odd objects for their nests, from gloves to cuddly toys [[rspb-red-kite]]."],
    habitats: [
      "Red kites are centred on the Chilterns, Wales, Yorkshire and eastern Scotland, over farmland and woodland [[bto-red-kite]].",
      "The UK had about 4,400 pairs in 2016, an increase of over 2,600% since 1995 following reintroduction [[bto-red-kite]].",
    ],
    development: [
      C.altricialGeneral + " Red kite chicks hatch downy and helpless and take 50 to 60 days to fledge [[bto-red-kite]].",
      "Red kites usually breed at two years old and typically live about four years, but the oldest ringed bird lived over 25 years [[bto-red-kite]].",
    ],
  },
  reproduction: {
    mating: ["Red kites breed as pairs in woodland [[rspb-red-kite]]. " + C.reproGeneral],
    courtship: ["Nesting usually starts in March, with eggs laid from late March to April [[rspb-red-kite]]."],
    eggs: ["The usual clutch is two eggs, incubated mainly by the female for 31 to 32 days [[bto-red-kite]]. " + C.eggGeneral],
    nesting: ["Red kites build large, untidy nests high in the canopy of broadleaved or conifer trees, sometimes taking over raven or buzzard nests. They line them with wool, grass and twigs, plus anything that catches their eye [[rspb-red-kite]]."],
    hatching: ["Chicks hatch downy but helpless [[bto-red-kite]]."],
    care: ["Red kites raise one brood a year and the young stay in the nest for around two months [[bto-red-kite]]."],
  },
  notes: { skeleton: { toes: "Red kites have relatively weak talons for a bird of prey, which is why they mainly eat carrion [[rspb-red-kite]]." } },
};
export default b;

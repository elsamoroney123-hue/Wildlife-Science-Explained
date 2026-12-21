/** Scientifically grounded dichotomous keys for common UK field finds. */

export type KeyNote = { slug: string; title: string };
export type KeyResult = {
  name: string;
  sci?: string;
  tips: string[];
  notes?: KeyNote[];
};
export type KeyNode =
  | { q: string; yes: string; no: string; yesLabel?: string; noLabel?: string }
  | { result: KeyResult };

export type DichotomousKey = {
  id: string;
  title: string;
  intro: string;
  start: string;
  nodes: Record<string, KeyNode>;
};

export const idKeys: DichotomousKey[] = [
  {
    id: "signs",
    title: "Who left this?",
    intro: "Tracks, droppings, pellets, chewed food and holes. Look at the whole sign, not one clue alone.",
    start: "s1",
    nodes: {
      s1: { q: "Is the sign a footprint or a trail of prints?", yes: "s2", no: "s8" },
      s2: { q: "Does the print show two pointed halves, like a cloven hoof?", yes: "deer", no: "s3" },
      s3: { q: "Are there five toes, with long claw marks often showing well in front of the pads?", yes: "s4", no: "s5" },
      s4: { q: "Is the trail near water, with slightly webbed toes and a long heel?", yes: "otter", no: "badger" },
      s5: { q: "Are there four toes, an oval outline, and claw marks usually visible?", yes: "s6", no: "s7" },
      s6: { q: "Is the print neat and oval, often in a straight line, about 5 cm long?", yes: "fox", no: "dog" },
      s7: { q: "Are the hind prints long, and do they land ahead of the smaller front prints in a bound?", yes: "rabbit", no: "hedgehog" },
      s8: { q: "Is it a dropping, pellet or spraint?", yes: "s9", no: "s13" },
      s9: { q: "Is it a tightly packed, fur-and-bone pellet, often under a perch or barn?", yes: "owl-pellet", no: "s10" },
      s10: { q: "Is it a twisted, tapering dropping with a pointed end, often on a path or tussock?", yes: "fox-scat", no: "s11" },
      s11: { q: "Is it a dark, sweet-smelling spraint on a rock or log by water?", yes: "otter-spraint", no: "s12" },
      s12: { q: "Is it a small, dark dropping packed with insect remains, left on a lawn at night?", yes: "hedgehog-drop", no: "badger-latrine" },
      s13: { q: "Is it a chewed cone, nut or fruit?", yes: "s14", no: "s15" },
      s14: { q: "Is the cone stripped messily, with scales left attached at the tip like a chewed core?", yes: "squirrel-cone", no: "mouse-nut" },
      s15: { q: "Is the hole wider than a hand, with a spoil heap of soil and bedding nearby?", yes: "badger-sett", no: "rabbit-burrow" },
      deer: { result: { name: "Deer (often roe or fallow)", sci: "Capreolus capreolus", tips: ["Two pointed cleaves, sometimes with dew-claw marks in soft mud.", "A walking deer often leaves a neat, slightly staggered trail."], notes: [] } },
      otter: { result: { name: "Eurasian otter", sci: "Lutra lutra", tips: ["Five toes, often with a hint of webbing, on river mud.", "Look also for spraint on prominent rocks."], notes: [{ slug: "eurasian-otter-return-oxfordshire", title: "The return of the otter to Oxfordshire's rivers" }] } },
      badger: { result: { name: "European badger", sci: "Meles meles", tips: ["Five toes in a shallow arc, long claws printing well ahead of the pads.", "The trail is wide; badgers often use the same path night after night."], notes: [{ slug: "badgers-wytham-woods-social-lives", title: "Badgers of Wytham Woods: setts, worms and social lives" }] } },
      fox: { result: { name: "Red fox", sci: "Vulpes vulpes", tips: ["Oval print, four toes, claws usually showing, often in a direct register line.", "Dog prints are usually rounder and more splayed."], notes: [] } },
      dog: { result: { name: "Domestic dog", sci: "Canis familiaris", tips: ["Rounder than a fox, toes more spread, claws often blunt.", "The trail may wander; foxes more often trot in a straight line."], notes: [] } },
      rabbit: { result: { name: "Rabbit or hare", sci: "Oryctolagus cuniculus", tips: ["Hind feet land ahead of the smaller front feet in a bound.", "Hare prints are larger; rabbit trails often lead to a burrow."], notes: [] } },
      hedgehog: { result: { name: "West European hedgehog", sci: "Erinaceus europaeus", tips: ["Small five-toed prints, often a slightly waddling trail.", "Night-time lawn droppings packed with insect bits are a strong clue."], notes: [{ slug: "hedgehogs-rural-decline-urban-hope", title: "Hedgehogs: rural decline and urban hope" }] } },
      "owl-pellet": { result: { name: "Owl pellet (often barn owl or tawny owl)", sci: "Tyto alba", tips: ["A pellet is regurgitated fur, bone and feather, not a dropping.", "Barn owl pellets are usually dark and compact; look under roosts."], notes: [{ slug: "barn-owl-silent-hunter", title: "Barn owls: how a ghostly hunter hears and flies in silence" }] } },
      "fox-scat": { result: { name: "Red fox dropping", sci: "Vulpes vulpes", tips: ["Often twisted, with a pointed tip, and may contain fur, berries or bone.", "Foxes leave scat on prominent spots as scent marks."], notes: [] } },
      "otter-spraint": { result: { name: "Otter spraint", sci: "Lutra lutra", tips: ["Dark, often sweet or musky, placed on rocks, logs or bridge ledges by water.", "Spraint is a signal as much as waste."], notes: [{ slug: "eurasian-otter-return-oxfordshire", title: "The return of the otter to Oxfordshire's rivers" }] } },
      "hedgehog-drop": { result: { name: "Hedgehog dropping", sci: "Erinaceus europaeus", tips: ["Cylindrical, dark, and full of shiny insect fragments.", "Usually found on lawns and paths after a night of foraging."], notes: [{ slug: "hedgehogs-rural-decline-urban-hope", title: "Hedgehogs: rural decline and urban hope" }] } },
      "badger-latrine": { result: { name: "Badger latrine", sci: "Meles meles", tips: ["Badgers dig small pits and leave several droppings together.", "Latrines often sit on territory boundaries near a sett."], notes: [{ slug: "badgers-wytham-woods-social-lives", title: "Badgers of Wytham Woods: setts, worms and social lives" }] } },
      "squirrel-cone": { result: { name: "Grey squirrel (chewed cone)", sci: "Sciurus carolinensis", tips: ["Squirrels strip scales from the base, leaving a ragged core with a tuft at the tip.", "Mice nibble a neater hole in nuts rather than shredding cones."], notes: [] } },
      "mouse-nut": { result: { name: "Wood mouse (opened nut)", sci: "Apodemus sylvaticus", tips: ["A neat round hole, often with tooth marks on the rim.", "Hazel nuts opened this way are a classic small-mammal sign."], notes: [{ slug: "hazel-dormouse-woods-and-hedgerows", title: "Hazel dormice: woods and hedgerows" }] } },
      "badger-sett": { result: { name: "Badger sett", sci: "Meles meles", tips: ["A wide D-shaped or oval entrance, often with a large spoil heap.", "Fresh bedding and well-worn paths suggest an active sett."], notes: [{ slug: "badgers-wytham-woods-social-lives", title: "Badgers of Wytham Woods: setts, worms and social lives" }] } },
      "rabbit-burrow": { result: { name: "Rabbit burrow", sci: "Oryctolagus cuniculus", tips: ["Smaller than a sett, often in a warren of several holes.", "Look for scrapes, droppings and grazed turf nearby."], notes: [] } },
    },
  },
  {
    id: "fungi",
    title: "Fungi ID Key",
    intro: "Start with how the fungus is built: bracket or mushroom, then gills, pores or teeth. Never eat a wild fungus from this key.",
    start: "f1",
    nodes: {
      f1: { q: "Is it a woody bracket or shelf growing from a trunk or log, without a central stem?", yes: "f2", no: "f3" },
      f2: { q: "Is the underside bright sulphur-yellow to orange, on oak or other broadleaf wood?", yes: "chicken", no: "birch-bracket" },
      f3: { q: "Does the underside have gills (thin blades) rather than pores or spines?", yes: "f4", no: "f8" },
      f4: { q: "Is the cap scarlet to orange, flecked with white patches, often under birch?", yes: "fly-agaric", no: "f5" },
      f5: { q: "Is the cap olive, bronze or yellowish, with a white stem, ring, and a sack-like volva at the base?", yes: "death-cap", no: "f6" },
      f6: { q: "Is the cap white and shaggy, with gills that turn pink then black and melt into ink?", yes: "inkcap", no: "f7" },
      f7: { q: "Does it grow in overlapping shelves on wood, with pale gills running down a short side stem?", yes: "oyster", no: "field-mushroom" },
      f8: { q: "Is the underside a sponge of pores rather than spines or a smooth crust?", yes: "f9", no: "f10" },
      f9: { q: "Is the cap like a brown bread bun, with a swollen stem and a fine net pattern?", yes: "cep", no: "birch-bolete" },
      f10: { q: "Does the underside have hanging spines or teeth?", yes: "hedgehog-fungus", no: "puffball" },
      chicken: { result: { name: "Chicken of the woods", sci: "Laetiporus sulphureus", tips: ["Soft, overlapping yellow-orange shelves on living or dead broadleaf trees.", "The pore surface is sulphur yellow when fresh."], notes: [{ slug: "mycorrhizal-fungi-forest-networks", title: "Mycorrhizal fungi and forest networks" }] } },
      "birch-bracket": { result: { name: "Birch polypore", sci: "Fomitopsis betulina", tips: ["A smooth grey-brown kidney-shaped bracket, almost always on birch.", "The white pore surface bruises brownish."], notes: [] } },
      "fly-agaric": { result: { name: "Fly agaric", sci: "Amanita muscaria", tips: ["Scarlet cap with white veil flecks, white gills, ring, and a bulbous base.", "Highly toxic. The white spots can wash off in rain."], notes: [] } },
      "death-cap": { result: { name: "Death cap", sci: "Amanita phalloides", tips: ["Olive or yellowish cap, white gills, ring, and a volva cup at the base.", "Deadly poisonous. Always check the base of an Amanita."], notes: [] } },
      inkcap: { result: { name: "Shaggy inkcap", sci: "Coprinus comatus", tips: ["Tall white shaggy cap; gills turn pink then black and liquefy.", "Often on lawns, verges and disturbed ground."], notes: [] } },
      oyster: { result: { name: "Oyster mushroom", sci: "Pleurotus ostreatus", tips: ["Oyster-shaped caps in shelves on dead wood, with pale gills running down the stem.", "The cap is grey, blue-grey or brown."], notes: [] } },
      "field-mushroom": { result: { name: "Field mushroom", sci: "Agaricus campestris", tips: ["White cap, pink then chocolate gills, and a thin ring, usually in grassland.", "Compare carefully with yellow-staining and other Agaricus species."], notes: [] } },
      cep: { result: { name: "Penny bun / cep", sci: "Boletus edulis", tips: ["Brown bun-like cap, white to olive pores, swollen stem with a pale net.", "Mycorrhizal with oak, beech, birch and pine."], notes: [{ slug: "mycorrhizal-fungi-forest-networks", title: "Mycorrhizal fungi and forest networks" }] } },
      "birch-bolete": { result: { name: "Brown birch bolete", sci: "Leccinum scabrum", tips: ["Brown cap and a stem with dark scabers, always with birch.", "Pores are white to grey, not yellow."], notes: [] } },
      "hedgehog-fungus": { result: { name: "Hedgehog fungus", sci: "Hydnum repandum", tips: ["Cream to apricot cap with soft spines underneath, not gills.", "The spines rub off easily."], notes: [] } },
      puffball: { result: { name: "Common puffball or earthball", sci: "Lycoperdon perlatum", tips: ["A round fruit body with no gills or stem cap. True puffballs are white inside when young.", "Earthballs have a thick rind and dark interior — do not confuse them."], notes: [] } },
    },
  },
  {
    id: "trees",
    title: "Tree ID Key",
    intro: "Look at leaves or needles first: arrangement, simple or compound, then the leaf edge.",
    start: "t1",
    nodes: {
      t1: { q: "Does the tree have needles or scale-like leaves, rather than broad leaves?", yes: "t2", no: "t4" },
      t2: { q: "Are the leaves tiny overlapping scales, and is the bark reddish and stringy?", yes: "yew-or-cypress", no: "t3" },
      t3: { q: "Are the needles in pairs, blue-green, on a tree with orange upper bark?", yes: "scots-pine", no: "yew" },
      t4: { q: "Are the leaves opposite each other on the twig, rather than alternate?", yes: "t5", no: "t7" },
      t5: { q: "Is each leaf made of several leaflets (a compound leaf)?", yes: "ash", no: "t6" },
      t6: { q: "Is the leaf palmately lobed, like a hand, with milky sap in the stalk?", yes: "sycamore", no: "field-maple" },
      t7: { q: "Is the leaf compound, with leaflets along a central stalk?", yes: "t8", no: "t9" },
      t8: { q: "Are there usually five to seven large leaflets spreading from one point, like fingers?", yes: "horse-chestnut", no: "rowan" },
      t9: { q: "Is the leaf deeply lobed, with rounded lobes and no sharp teeth?", yes: "oak", no: "t10" },
      t10: { q: "Is the leaf oval, with a wavy untoothed edge and silky hairs when young?", yes: "beech", no: "t11" },
      t11: { q: "Is the leaf triangular to diamond-shaped, with a pointed tip, on white peeling bark?", yes: "birch", no: "t12" },
      t12: { q: "Is the leaf evergreen, glossy and spiny?", yes: "holly", no: "t13" },
      t13: { q: "Is the leaf oval and finely toothed, with a hairy underside and a hazel catkin in late winter?", yes: "hazel", no: "hawthorn" },
      "yew-or-cypress": { result: { name: "Yew or a cypress", sci: "Taxus baccata", tips: ["Yew has dark green needles in two rows and red berry-like arils on female trees.", "Leyland and Lawson cypress have scale leaves and cones, not arils."], notes: [{ slug: "european-yew-churchyard-ancients", title: "Yews: Britain's ancient churchyard trees, poison and all" }] } },
      "scots-pine": { result: { name: "Scots pine", sci: "Pinus sylvestris", tips: ["Needles in pairs, often twisted, blue-green.", "Upper bark is orange and flaky; cones are small and pointed."], notes: [] } },
      yew: { result: { name: "Yew", sci: "Taxus baccata", tips: ["Flat dark needles, paler beneath, arranged in two rows.", "All parts except the red aril flesh are poisonous."], notes: [{ slug: "european-yew-churchyard-ancients", title: "Yews: Britain's ancient churchyard trees, poison and all" }] } },
      ash: { result: { name: "Ash", sci: "Fraxinus excelsior", tips: ["Opposite compound leaves, usually 7–13 leaflets.", "Black buds in winter are a classic ash clue."], notes: [] } },
      sycamore: { result: { name: "Sycamore", sci: "Acer pseudoplatanus", tips: ["Opposite five-lobed leaves with coarse teeth.", "The leaf stalk often has milky sap; bark becomes plated with age."], notes: [] } },
      "field-maple": { result: { name: "Field maple", sci: "Acer campestre", tips: ["Opposite leaves with five rounded lobes, smaller than sycamore.", "Often a hedgerow tree; autumn colour is clear yellow."], notes: [{ slug: "hedgerows-wildlife-corridors", title: "Hedgerows: wildlife corridors" }] } },
      "horse-chestnut": { result: { name: "Horse chestnut", sci: "Aesculus hippocastanum", tips: ["Opposite palmate leaves with 5–7 large leaflets.", "Sticky buds in spring; conkers in autumn."], notes: [] } },
      rowan: { result: { name: "Rowan", sci: "Sorbus aucuparia", tips: ["Alternate pinnate leaves with many toothed leaflets.", "Cream flowers, then scarlet berries loved by birds."], notes: [] } },
      oak: { result: { name: "English oak", sci: "Quercus robur", tips: ["Alternate lobed leaves with almost no stalk, and small ear-like lobes at the base.", "Acorns sit on long stalks."], notes: [{ slug: "english-oak-ancient-woodland", title: "The English oak: how one tree supports 2,300 species" }] } },
      beech: { result: { name: "Beech", sci: "Fagus sylvatica", tips: ["Oval leaves with a wavy edge, silky when young.", "Smooth grey bark; mast cases are bristly."], notes: [] } },
      birch: { result: { name: "Silver birch", sci: "Betula pendula", tips: ["Triangular, double-toothed leaves on hairless hanging twigs.", "White bark with dark diamond marks."], notes: [] } },
      holly: { result: { name: "Holly", sci: "Ilex aquifolium", tips: ["Evergreen glossy leaves; lower leaves often spiny, upper leaves smoother.", "Female trees carry red berries."], notes: [] } },
      hazel: { result: { name: "Hazel", sci: "Corylus avellana", tips: ["Roundish, softly hairy, double-toothed leaves.", "Yellow catkins in late winter; nuts in autumn."], notes: [{ slug: "hazel-dormouse-woods-and-hedgerows", title: "Hazel dormice: woods and hedgerows" }] } },
      hawthorn: { result: { name: "Hawthorn", sci: "Crataegus monogyna", tips: ["Deeply cut, lobed leaves on thorny twigs.", "White May blossom, then red haws."], notes: [{ slug: "hedgerows-wildlife-corridors", title: "Hedgerows: wildlife corridors" }] } },
    },
  },
];

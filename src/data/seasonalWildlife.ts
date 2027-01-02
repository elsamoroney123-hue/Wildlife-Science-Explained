export interface SeasonalItem {
  id: string;
  group: "Birds" | "Mammals" | "Fungi" | "Plants and invertebrates";
  name: string;
  tip: string;
}

export interface SeasonalMonth {
  month: number;
  name: string;
  intro: string;
  items: SeasonalItem[];
}

export const seasonalMonths: SeasonalMonth[] = [
  {
    month: 1,
    name: "January",
    intro: "Midwinter is quiet above ground, but wetlands fill with visiting wildfowl and foxes are noisy after dark.",
    items: [
      { id: "jan-wigeon", group: "Birds", name: "Wigeon and teal", tip: "Look on flooded meadows and reservoirs. Listen for the wigeon's whistling 'whee-oo' at dusk." },
      { id: "jan-fox", group: "Mammals", name: "Red fox", tip: "January is peak fox mating season. Listen for eerie screams after dark, and look for tracks in snow or mud." },
      { id: "jan-velvet", group: "Fungi", name: "Velvet shank", tip: "Look for orange-brown caps on dead elm, beech and other hardwood after frost. The stem is dark and velvety." },
      { id: "jan-snowdrop", group: "Plants and invertebrates", name: "Snowdrop", tip: "The first snowdrops open in churchyards and damp woods. On mild days, queen bumblebees may already be searching for nectar." },
    ],
  },
  {
    month: 2,
    name: "February",
    intro: "Late winter brings frogspawn, drumming woodpeckers and the first hazel catkins.",
    items: [
      { id: "feb-woodpecker", group: "Birds", name: "Great spotted woodpecker", tip: "Listen for drumming on dead branches. Both sexes drum to claim a territory before leaves hide the trees." },
      { id: "feb-badger", group: "Mammals", name: "Badger cubs underground", tip: "Cubs are born in the sett. Watch spoil heaps and paths from a distance at dusk; do not disturb the sett." },
      { id: "feb-jelly", group: "Fungi", name: "Jelly ear", tip: "Look for brown, ear-shaped brackets on elder. They stay out through cold snaps when other fungi vanish." },
      { id: "feb-frog", group: "Plants and invertebrates", name: "Common frog", tip: "On mild, wet nights frogs return to ponds. Look for clumps of spawn in shallow water from late February." },
    ],
  },
  {
    month: 3,
    name: "March",
    intro: "Spring starts in the woods: chiffchaffs arrive, hares box in the fields, and lesser celandine lights up the banks.",
    items: [
      { id: "mar-chiffchaff", group: "Birds", name: "Chiffchaff", tip: "Listen for the two-note 'chiff-chaff' song in parks and woodland edges, often before the leaves open." },
      { id: "mar-hare", group: "Mammals", name: "Brown hare", tip: "On open farmland at dawn, look for hares chasing and boxing. Leverets may already be hidden in forms." },
      { id: "mar-scarlet", group: "Fungi", name: "Scarlet elf cup", tip: "Search mossy banks and buried sticks for bright red cups. They are easiest to spot before the canopy closes." },
      { id: "mar-celandine", group: "Plants and invertebrates", name: "Lesser celandine", tip: "Starry yellow flowers open on sunny banks. Early mining bees visit them on warm afternoons." },
    ],
  },
  {
    month: 4,
    name: "April",
    intro: "Bluebells, swallows and orange-tip butterflies mark the heart of spring.",
    items: [
      { id: "apr-swallow", group: "Birds", name: "Swallow", tip: "Watch farmyards, lakes and village greens for the first swallows hawking insects low over water." },
      { id: "apr-dormouse", group: "Mammals", name: "Hazel dormouse", tip: "Dormice wake from hibernation. Look for neatly nibbled hazel nuts later in the year; in April, listen at dusk in ancient coppice." },
      { id: "apr-morel", group: "Fungi", name: "Morel", tip: "Search ash woods, old orchards and wood-chip beds for honeycomb caps. Only eat wild fungi if an expert has checked them." },
      { id: "apr-bluebell", group: "Plants and invertebrates", name: "English bluebell", tip: "Ancient woods turn blue. Native bluebells have creamy pollen and flowers hanging to one side; Spanish hybrids look stiffer." },
    ],
  },
  {
    month: 5,
    name: "May",
    intro: "Dawn chorus peaks, fox cubs play above ground, and orchids appear on chalk grassland.",
    items: [
      { id: "may-swift", group: "Birds", name: "Swift", tip: "Listen for screaming parties over towns and villages. Swifts nest in roof spaces and feed entirely on the wing." },
      { id: "may-foxcub", group: "Mammals", name: "Fox cubs", tip: "Cubs play near earths at dawn and dusk. Watch quietly from a path and do not approach the den." },
      { id: "may-chicken", group: "Fungi", name: "Chicken of the woods", tip: "Look for bright yellow-orange brackets on oak, cherry and yew. Young specimens are soft; older ones turn chalky." },
      { id: "may-orchid", group: "Plants and invertebrates", name: "Early purple orchid", tip: "On chalk downs and old meadows, look for magenta spikes among cowslips. Leave them unpicked." },
    ],
  },
  {
    month: 6,
    name: "June",
    intro: "Long evenings are good for bats, glow-worms and grassland flowers.",
    items: [
      { id: "jun-nightjar", group: "Birds", name: "Nightjar", tip: "On heaths at dusk, listen for the churring song and watch for silent, moth-like flight over bracken." },
      { id: "jun-pipistrelle", group: "Mammals", name: "Common pipistrelle", tip: "At sunset, watch for small bats hawking along hedges and over ponds. A bat detector helps separate species." },
      { id: "jun-dryad", group: "Fungi", name: "Dryad's saddle", tip: "Large, scaly brackets appear on elm, sycamore and other hardwood. The cap looks like a saddle or a pheasant's back." },
      { id: "jun-glow", group: "Plants and invertebrates", name: "Glow-worm", tip: "On warm, still nights, look for the female's green light on chalk grassland and railway banks. Keep torches low." },
    ],
  },
  {
    month: 7,
    name: "July",
    intro: "High summer is peak time for butterflies, orchids of wet meadows, and fungi after rain.",
    items: [
      { id: "jul-hobby", group: "Birds", name: "Hobby", tip: "Watch wetlands and heaths for a falcon hawking dragonflies. Hobbies often hunt over reedbeds on summer evenings." },
      { id: "jul-otter", group: "Mammals", name: "Otter cubs", tip: "Family groups may fish at dawn. Look for spraint on rocks and five-toed tracks in river mud." },
      { id: "jul-chanterelle", group: "Fungi", name: "Chanterelle", tip: "After rain, search mossy oak and beech woods for egg-yolk yellow funnels with blunt, forked ridges, not true gills." },
      { id: "jul-marbled", group: "Plants and invertebrates", name: "Marbled white", tip: "Unimproved grassland fills with these black-and-white butterflies. Look too for pyramidal orchids on chalk banks." },
    ],
  },
  {
    month: 8,
    name: "August",
    intro: "Heather blooms, swallows gather, and the first autumn fungi appear after thunderstorms.",
    items: [
      { id: "aug-swallow-roost", group: "Birds", name: "Swallow roosts", tip: "At dusk, watch reedbeds for swirling flocks of swallows dropping in to roost before migration." },
      { id: "aug-bat", group: "Mammals", name: "Daubenton's bat", tip: "Over canals and slow rivers, look for a bat trawling insects just above the water with a steady, low flight." },
      { id: "aug-bolete", group: "Fungi", name: "Penny bun", tip: "Search oak, beech and pine woods for brown-capped boletes with a white pore surface and a netted stem." },
      { id: "aug-heather", group: "Plants and invertebrates", name: "Heather and grayling", tip: "Heaths turn purple. Grayling butterflies rest with closed wings on bare ground and vanish against the soil." },
    ],
  },
  {
    month: 9,
    name: "September",
    intro: "Rutting deer, migrant birds and the main fungus season make September a rich month in the field.",
    items: [
      { id: "sep-martin", group: "Birds", name: "House martin", tip: "Watch village streets for late broods still being fed, and wires filling with birds before they leave." },
      { id: "sep-deer", group: "Mammals", name: "Red deer rut", tip: "In deer parks and uplands, listen for roaring stags at dawn. Keep well back and do not walk between a stag and his hinds." },
      { id: "sep-fly", group: "Fungi", name: "Fly agaric", tip: "Look under birch for the classic red cap with white flecks. It is poisonous: photograph it and leave it." },
      { id: "sep-ivy", group: "Plants and invertebrates", name: "Ivy bees", tip: "Flowering ivy is a late nectar source. On sunny walls, listen for the hum of ivy bees and late hoverflies." },
    ],
  },
  {
    month: 10,
    name: "October",
    intro: "Autumn colour, fieldfares arriving, and fungi at their most varied.",
    items: [
      { id: "oct-fieldfare", group: "Birds", name: "Fieldfare and redwing", tip: "Listen for the fieldfare's 'chack-chack' as winter thrushes arrive to feed on hedgerow berries." },
      { id: "oct-hedgehog", group: "Mammals", name: "Hedgehog", tip: "Hedgehogs feed hard before hibernation. Check long grass before strimming, and leave log piles and leaf heaps." },
      { id: "oct-waxcap", group: "Fungi", name: "Waxcaps", tip: "Old, unfertilised grassland can hold scarlet, golden and pink waxcaps. These meadows are rare, so tread lightly." },
      { id: "oct-conker", group: "Plants and invertebrates", name: "Conkers and berries", tip: "Horse chestnut, hawthorn and holly feed jays, mice and thrushes. Look for jay feathers under oaks where they cache acorns." },
    ],
  },
  {
    month: 11,
    name: "November",
    intro: "Starling murmurations, rutting fallow deer, and fungi that fruit into the cold.",
    items: [
      { id: "nov-starling", group: "Birds", name: "Starling murmuration", tip: "At dusk, watch reedbeds, piers and city centres for swirling flocks dropping in to roost." },
      { id: "nov-fallow", group: "Mammals", name: "Fallow deer", tip: "Bucks groan and thrash vegetation in the rut. In parks, watch from paths and keep dogs on leads." },
      { id: "nov-oyster", group: "Fungi", name: "Oyster mushroom", tip: "Look for overlapping grey-brown shelves on dead beech and other hardwood after rain." },
      { id: "nov-holly", group: "Plants and invertebrates", name: "Holly and late ivy", tip: "Berries feed thrushes. On mild days, a few red admirals and peacock butterflies may still be on the wing." },
    ],
  },
  {
    month: 12,
    name: "December",
    intro: "Short days suit wetland birds, fox tracks in frost, and fungi that ignore the cold.",
    items: [
      { id: "dec-bittern", group: "Birds", name: "Bittern", tip: "In reedbeds, scan the reed edge at dawn and dusk. A bittern freezes with its bill up, so look for a vertical stripe among the stems." },
      { id: "dec-fox", group: "Mammals", name: "Fox tracks", tip: "Frost and snow make tracks easy to read. A straight line of neat oval prints is often a fox, not a dog." },
      { id: "dec-velvet", group: "Fungi", name: "Velvet shank", tip: "After frost, look again on dead hardwood. Velvet shank can fruit through winter when most fungi have gone." },
      { id: "dec-holly-bird", group: "Plants and invertebrates", name: "Mistletoe", tip: "Look up into lime, apple and poplar for evergreen clumps. Mistle thrushes defend berry-laden trees in winter." },
    ],
  },
];

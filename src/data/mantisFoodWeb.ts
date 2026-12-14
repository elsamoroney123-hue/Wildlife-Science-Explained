/** Peacock mantis shrimp food web data (36 organisms, 6 tiers). Built from the verified research; see the post's source list. */
export interface WebNode { id: string; row: number; cx: number; w: number; lab: string; sl: string; sci: string; guild: string; role: string }
export const TIERS = [
 "Apex & large predators",
 "Mesopredators & competitors",
 "Focal species & planktivores",
 "Benthic prey & herbivores",
 "Zooplankton, detritivores & corals",
 "Producers & decomposers"
] as const;
export const NODES: WebNode[] = [
 {
  "id": "blacktip",
  "row": 0,
  "cx": 200,
  "w": 240,
  "lab": "Blacktip reef shark",
  "sl": "Carcharhinus melanopterus",
  "sci": "Carcharhinus melanopterus",
  "guild": "Apex predator of fishes, cephalopods and crustaceans",
  "role": "Reef shark feeding mostly on small bony fishes such as groupers, with squid, octopus, cuttlefish and crustaceans also eaten."
 },
 {
  "id": "whitetip",
  "row": 0,
  "cx": 740,
  "w": 240,
  "lab": "Whitetip reef shark",
  "sl": "Triaenodon obesus",
  "sci": "Triaenodon obesus",
  "guild": "Apex predator of reef fishes, octopus and crabs",
  "role": "Reef shark taking mainly reef bony fishes (eels, snappers, damselfishes, parrotfishes, triggerfishes) plus octopus, spiny lobsters and crabs."
 },
 {
  "id": "grouper",
  "row": 0,
  "cx": 460,
  "w": 240,
  "lab": "Groupers & coral trout",
  "sl": "Plectropomus, Epinephelus",
  "sci": "Plectropomus leopardus; Epinephelus fasciatus",
  "guild": "Piscivore / large crustacean eater",
  "role": "Coral trout adults eat mainly fish (such as damselfish, wrasses and parrotfish). Blacktip grouper diet records include crabs, shrimps, octopus, brittle stars and stomatopods (Kenya)."
 },
 {
  "id": "snapper",
  "row": 0,
  "cx": 1000,
  "w": 240,
  "lab": "Snappers",
  "sl": "Lutjanus spp.",
  "sci": "Lutjanus kasmira, L. sebae, L. sanguineus",
  "guild": "Carnivore on fishes, crabs, shrimps, stomatopods",
  "role": "Prey mix varies by species: L. kasmira is mostly fish, crabs and young prawns with stomatopods minor; L. sebae and L. sanguineus eat fishes, crabs and stomatopods."
 },
 {
  "id": "tuna",
  "row": 0,
  "cx": 1320,
  "w": 240,
  "lab": "Yellowfin tuna",
  "sl": "Thunnus albacares",
  "sci": "Thunnus albacares",
  "guild": "Pelagic predator",
  "role": "Open-water predator and the one predator named for O. scyllarus in the sources checked: peacock mantis shrimp have been found in yellowfin tuna stomachs."
 },
 {
  "id": "wrasse",
  "row": 1,
  "cx": 140,
  "w": 205,
  "lab": "Humphead wrasse",
  "sl": "Cheilinus undulatus",
  "sci": "Cheilinus undulatus",
  "guild": "Opportunistic carnivore (molluscs, crustaceans, urchins)",
  "role": "Large diurnal carnivore eating molluscs, crustaceans, sea urchins, brittle stars and benthic fishes. IUCN Endangered."
 },
 {
  "id": "trigger",
  "row": 1,
  "cx": 370,
  "w": 205,
  "lab": "Triggerfish",
  "sl": "Balistapus undulatus",
  "sci": "Balistapus undulatus",
  "guild": "Benthic carnivore (crabs, urchins, molluscs)",
  "role": "Strong-jawed reef fish eating crabs, sea urchins and molluscs, so it competes with the mantis shrimp for shelled prey. Peacock mantis shrimp have been seen killing triggerfish in captivity."
 },
 {
  "id": "cuttle",
  "row": 1,
  "cx": 600,
  "w": 205,
  "lab": "Broadclub cuttlefish",
  "sl": "Sepia latimanus",
  "sci": "Sepia latimanus",
  "guild": "Visual ambush predator",
  "role": "Daytime reef cephalopod that feeds on small fish, shrimps and crabs."
 },
 {
  "id": "moray",
  "row": 1,
  "cx": 820,
  "w": 205,
  "lab": "Moray eels",
  "sl": "Muraenidae",
  "sci": "Muraenidae (e.g. Gymnothorax spp., Gymnomuraena zebra)",
  "guild": "Crevice carnivore (crabs, shrimps, stomatopods, fish)",
  "role": "Stomach contents of moray eels at Kuchierabu-jima, southern Japan, included crabs, shrimps, stomatopods, amphipods, snails, urchins and fish."
 },
 {
  "id": "octopus",
  "row": 1,
  "cx": 1040,
  "w": 205,
  "lab": "Day octopus",
  "sl": "Octopus cyanea",
  "sci": "Octopus cyanea",
  "guild": "Crustacean-eating reef octopus",
  "role": "Hunts by day and eats almost entirely crustaceans: in Hawaiian diet records 89% had crab remains and 41% stomatopods."
 },
 {
  "id": "bluering",
  "row": 1,
  "cx": 1260,
  "w": 205,
  "lab": "Blue-ringed octopus",
  "sl": "Hapalochlaena lunulata",
  "sci": "Hapalochlaena lunulata",
  "guild": "Venomous crab and shrimp hunter",
  "role": "Hunts crabs and shrimp and is reported to take smaller stomatopods, while peacock mantis shrimp have killed it in the lab: a two-way predator–prey link."
 },
 {
  "id": "mantis",
  "row": 2,
  "cx": 900,
  "w": 320,
  "lab": "Peacock mantis shrimp",
  "sl": "Odontodactylus scyllarus",
  "sci": "Odontodactylus scyllarus (Linnaeus, 1758)",
  "guild": "Benthic smasher; generalist carnivore",
  "role": "Burrows in sand, gravel and shell rubble near reefs, 3–40 m deep. Smashes gastropods, crabs and bivalves open with a cavitation-assisted strike, and sometimes eats soft-bodied prey."
 },
 {
  "id": "larva",
  "row": 2,
  "cx": 1260,
  "w": 230,
  "lab": "Mantis shrimp larva",
  "sl": "erichthus larva (pelagic)",
  "sci": "Odontodactylus scyllarus larva (erichthus type)",
  "guild": "Planktonic predator",
  "role": "Free-swimming larva that already hunts other plankton, including crustacean and fish larvae, before settling to the bottom as a young adult."
 },
 {
  "id": "plank",
  "row": 2,
  "cx": 1490,
  "w": 210,
  "lab": "Planktivorous fish",
  "sl": "Chromis, Dascyllus",
  "sci": "Chromis viridis, Dascyllus flavicaudus (damselfishes); fusiliers (Caesionidae)",
  "guild": "Planktivore",
  "role": "Reef fishes that pick zooplankton from the water; damselfish gut DNA included stomatopod larvae."
 },
 {
  "id": "parrot",
  "row": 3,
  "cx": 100,
  "w": 188,
  "lab": "Parrotfish",
  "sl": "Scarus spp.",
  "sci": "Scarus spp.",
  "guild": "Scraping herbivore / detritivore",
  "role": "Scrapes turf algae, detritus and microbes off reef surfaces, and grazes coralline algae."
 },
 {
  "id": "farmer",
  "row": 3,
  "cx": 300,
  "w": 188,
  "lab": "Farmer damselfish",
  "sl": "Stegastes nigricans",
  "sci": "Stegastes nigricans",
  "guild": "Territorial herbivore / omnivore",
  "role": "Defends and weeds turf-algae gardens, and also eats detritus and small benthic animals."
 },
 {
  "id": "urchin",
  "row": 3,
  "cx": 500,
  "w": 188,
  "lab": "Sea urchins",
  "sl": "Diadema, Tripneustes",
  "sci": "Diadema setosum; Tripneustes gratilla",
  "guild": "Grazer of algae and seagrass",
  "role": "Diadema grazes encrusting algae; Tripneustes gratilla is a major seagrass grazer."
 },
 {
  "id": "gastropod",
  "row": 3,
  "cx": 700,
  "w": 188,
  "lab": "Reef snails",
  "sl": "Trochus, Turbo",
  "sci": "Gastropoda (e.g. Trochus, Turbo, Cerithium)",
  "guild": "Algal grazer / hard-shelled prey",
  "role": "Shelled algal grazers and the classic hard-shelled prey a mantis shrimp smashes open."
 },
 {
  "id": "bivalve",
  "row": 3,
  "cx": 900,
  "w": 188,
  "lab": "Bivalves",
  "sl": "Annachlamys, Tridacna",
  "sci": "Bivalvia (scallop Annachlamys flabellata; giant clams Tridacna spp.)",
  "guild": "Filter feeder / hard-shelled prey",
  "role": "Filter-feeding molluscs; the scallop Annachlamys flabellata is recorded wild prey of O. scyllarus."
 },
 {
  "id": "crab",
  "row": 3,
  "cx": 1100,
  "w": 188,
  "lab": "Reef & xanthid crabs",
  "sl": "Xanthidae, Portunidae",
  "sci": "Brachyura (Xanthidae, Portunidae)",
  "guild": "Omnivore / scavenger; hard-shelled prey",
  "role": "The preferred prey of the adult mantis shrimp, and the main food of day octopus."
 },
 {
  "id": "hermit",
  "row": 3,
  "cx": 1300,
  "w": 188,
  "lab": "Hermit crabs",
  "sl": "Paguroidea",
  "sci": "Paguroidea (e.g. Dardanus spp.)",
  "guild": "Scavenger in borrowed shells",
  "role": "Crustaceans living in gastropod shells; smashers strike the shell until it breaks."
 },
 {
  "id": "alpheid",
  "row": 3,
  "cx": 1500,
  "w": 188,
  "lab": "Snapping shrimps",
  "sl": "Alpheidae",
  "sci": "Alpheidae",
  "guild": "Omnivore of sand and rubble",
  "role": "Small burrow- and crevice-dwelling shrimps eaten by octopus, morays and many fishes."
 },
 {
  "id": "seacuc",
  "row": 4,
  "cx": 100,
  "w": 188,
  "lab": "Sea cucumbers",
  "sl": "Holothuria atra",
  "sci": "Holothuria atra and other deposit-feeding holothurians",
  "guild": "Deposit-feeding detritivore",
  "role": "Swallow sediment, rework sand and recycle nutrients."
 },
 {
  "id": "brittle",
  "row": 4,
  "cx": 300,
  "w": 188,
  "lab": "Brittle stars",
  "sl": "Ophiuroidea",
  "sci": "Ophiuroidea",
  "guild": "Detritus / particle feeder",
  "role": "Small echinoderms of rubble and sand, eaten by wrasses, groupers and snappers."
 },
 {
  "id": "poly",
  "row": 4,
  "cx": 500,
  "w": 188,
  "lab": "Polychaete worms",
  "sl": "Polychaeta",
  "sci": "Polychaeta",
  "guild": "Detritivore / small predator",
  "role": "Bristle worms of sand, rubble and coral; minor prey of snappers and damselfishes."
 },
 {
  "id": "amph",
  "row": 4,
  "cx": 700,
  "w": 188,
  "lab": "Benthic amphipods",
  "sl": "Amphipoda",
  "sci": "Amphipoda",
  "guild": "Detritivore / grazer",
  "role": "Small crustaceans of sand and algae; juvenile moray eels feed largely on them."
 },
 {
  "id": "coral",
  "row": 4,
  "cx": 1000,
  "w": 230,
  "lab": "Reef-building corals",
  "sl": "Scleractinia",
  "sci": "Scleractinia",
  "guild": "Mixotroph (symbiont sugars + zooplankton)",
  "role": "Fed mostly by their zooxanthellae, they also catch plankton and build the rubble mantis shrimp burrow in."
 },
 {
  "id": "zoop",
  "row": 4,
  "cx": 1400,
  "w": 230,
  "lab": "Zooplankton",
  "sl": "copepods etc.",
  "sci": "Copepoda and other small drifting animals",
  "guild": "Primary consumer (grazes phytoplankton)",
  "role": "Links microscopic algae to planktivorous fish, corals and mantis-shrimp larvae."
 },
 {
  "id": "bact",
  "row": 5,
  "cx": 100,
  "w": 188,
  "lab": "Bacteria & fungi",
  "sl": "decomposers",
  "sci": "Marine bacteria and fungi",
  "guild": "Decomposers",
  "role": "Break down dead organic matter and coral mucus in reef sands."
 },
 {
  "id": "detritus",
  "row": 5,
  "cx": 300,
  "w": 188,
  "lab": "Marine detritus",
  "sl": "dead organic matter",
  "sci": "Dead organic matter, faeces, coral mucus",
  "guild": "Basal resource",
  "role": "Dead algae, faeces and coral mucus that feed deposit feeders and microbes."
 },
 {
  "id": "seagrass",
  "row": 5,
  "cx": 500,
  "w": 188,
  "lab": "Seagrass",
  "sl": "Thalassia hemprichii",
  "sci": "e.g. Thalassia hemprichii",
  "guild": "Primary producer",
  "role": "Flowering marine plants of sandy flats beside reefs."
 },
 {
  "id": "cca",
  "row": 5,
  "cx": 700,
  "w": 188,
  "lab": "Coralline algae",
  "sl": "Corallinales (CCA)",
  "sci": "Crustose coralline algae (Corallinales)",
  "guild": "Primary producer",
  "role": "Calcifying red algae that cement the reef."
 },
 {
  "id": "macro",
  "row": 5,
  "cx": 900,
  "w": 188,
  "lab": "Macroalgae",
  "sl": "Halimeda, Sargassum",
  "sci": "Halimeda spp., Sargassum spp.",
  "guild": "Primary producer",
  "role": "Large calcified green and brown algae."
 },
 {
  "id": "turf",
  "row": 5,
  "cx": 1100,
  "w": 188,
  "lab": "Turf & microalgae",
  "sl": "benthic microalgae",
  "sci": "Turf algae and benthic microalgae",
  "guild": "Primary producer",
  "role": "Short algae on reef surfaces, the main food of parrotfish and farmer damselfish."
 },
 {
  "id": "zoox",
  "row": 5,
  "cx": 1300,
  "w": 188,
  "lab": "Zooxanthellae",
  "sl": "Symbiodiniaceae",
  "sci": "Symbiodiniaceae",
  "guild": "Primary producer (symbiont)",
  "role": "Photosynthetic cells in coral tissue that pass up to 90% of what they make to the coral."
 },
 {
  "id": "phyto",
  "row": 5,
  "cx": 1500,
  "w": 188,
  "lab": "Phytoplankton",
  "sl": "free-floating algae",
  "sci": "Phytoplankton",
  "guild": "Primary producer",
  "role": "Microscopic drifting algae at the base of the open-water web."
 }
];
/** from>to:kind[:stage]  s=cited diet record of the mantis shrimp, t=taken from predator diet records, p=prey/predator link, g=grazing, c=competition, d=dead matter, m=larva settling. stage a/l/b */
export const RAW: string[] = ["phyto>zoop:g:b", "phyto>bivalve:g", "zoox>coral:p", "zoox>bivalve:g", "zoop>coral:g", "turf>parrot:p", "cca>parrot:p", "turf>farmer:p", "turf>urchin:p", "cca>urchin:p", "macro>urchin:g", "seagrass>urchin:p", "macro>gastropod:p", "turf>gastropod:p", "cca>gastropod:p", "turf>detritus:d", "macro>detritus:d", "phyto>detritus:d", "seagrass>detritus:d", "coral>detritus:d", "detritus>bact:g", "bact>seacuc:g", "detritus>seacuc:p", "detritus>brittle:g", "detritus>poly:g", "detritus>amph:g", "detritus>hermit:g", "detritus>crab:g", "detritus>alpheid:g", "detritus>farmer:p", "detritus>parrot:p", "poly>snapper:p", "poly>plank:p", "amph>moray:p", "amph>snapper:p", "brittle>wrasse:p", "brittle>grouper:p", "brittle>snapper:p", "hermit>snapper:p", "gastropod>mantis:s", "bivalve>mantis:s", "crab>mantis:s", "hermit>mantis:s", "alpheid>mantis:s", "bluering>mantis:s", "trigger>mantis:c", "mantis>bluering:t", "gastropod>trigger:p", "bivalve>trigger:p", "crab>trigger:p", "urchin>trigger:p", "gastropod>wrasse:p", "bivalve>wrasse:p", "crab>wrasse:p", "urchin>wrasse:p", "crab>octopus:p", "alpheid>octopus:p", "mantis>octopus:t", "moray>octopus:p", "crab>bluering:p", "alpheid>bluering:p", "crab>cuttle:p", "alpheid>cuttle:p", "plank>cuttle:g", "crab>moray:p", "alpheid>moray:p", "mantis>moray:t", "gastropod>moray:p", "urchin>moray:p", "mantis>snapper:t", "crab>snapper:p", "alpheid>snapper:p", "plank>snapper:g:b", "farmer>snapper:g", "mantis>grouper:t", "crab>grouper:p", "alpheid>grouper:p", "octopus>grouper:p", "plank>grouper:p:b", "farmer>grouper:p", "parrot>grouper:p", "mantis>tuna:s", "moray>whitetip:p", "snapper>whitetip:p", "farmer>whitetip:p", "plank>whitetip:p:b", "parrot>whitetip:p", "trigger>whitetip:p", "octopus>whitetip:p", "crab>whitetip:p", "grouper>blacktip:p", "octopus>blacktip:p", "cuttle>blacktip:p", "crab>blacktip:p", "zoop>larva:t:l", "larva>plank:p:l", "larva>mantis:m:l", "zoop>plank:p:b"];

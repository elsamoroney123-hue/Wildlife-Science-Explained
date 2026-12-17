/**
 * Reference library for the Biology section. Every DOI here was checked against Crossref (14 Dec 2026),
 * and every web page was opened. Bird pages cite these by key; numbers are assigned per page.
 */
export interface Ref {
  short: string;
  full: string;
  url: string;
}

const lib: Record<string, Ref> = {
  // ---- general avian anatomy & physiology ----
  proctor1993: { short: "Proctor & Lynch 1993", full: "Proctor, N.S. & Lynch, P.J. (1993) Manual of Ornithology: Avian Structure and Function. Yale University Press.", url: "https://yalebooks.yale.edu/book/9780300076196/manual-of-ornithology/" },
  dumont2010: { short: "Dumont 2010", full: "Dumont, E.R. (2010) Bone density and the lightweight skeletons of birds. Proceedings of the Royal Society B 277: 2193–2198.", url: "https://doi.org/10.1098/rspb.2010.0117" },
  codd2005: { short: "Codd et al. 2005", full: "Codd, J.R., Boggs, D.F., Perry, S.F. & Carrier, D.R. (2005) Activity of three muscles associated with the uncinate processes of the giant Canada goose Branta canadensis maximus. Journal of Experimental Biology 208: 849–857.", url: "https://doi.org/10.1242/jeb.01489" },
  poore1997: { short: "Poore et al. 1997", full: "Poore, S.O., Sánchez-Haiman, A. & Goslow, G.E. (1997) Wing upstroke and the evolution of flapping flight. Nature 387: 799–802.", url: "https://doi.org/10.1038/42930" },
  brown1997: { short: "Brown et al. 1997", full: "Brown, R.E., Brain, J.D. & Wang, N. (1997) The avian respiratory system: a unique model for studies of respiratory toxicosis and for monitoring air quality. Environmental Health Perspectives 105: 188–200.", url: "https://doi.org/10.1289/ehp.97105188" },
  elemans2015: { short: "Elemans et al. 2015", full: "Elemans, C.P.H. et al. (2015) Universal mechanisms of sound production and control in birds and mammals. Nature Communications 6: 8978.", url: "https://doi.org/10.1038/ncomms9978" },
  svihus2014: { short: "Svihus 2014", full: "Svihus, B. (2014) Function of the digestive system. Journal of Applied Poultry Research 23: 306–314.", url: "https://doi.org/10.3382/japr.2014-00937" },
  prum2002: { short: "Prum & Brush 2002", full: "Prum, R.O. & Brush, A.H. (2002) The evolutionary origin and diversification of feathers. Quarterly Review of Biology 77: 261–295.", url: "https://doi.org/10.1086/341993" },
  guioli2014: { short: "Guioli et al. 2014", full: "Guioli, S., Nandi, S., Zhao, D., Burgess-Shannon, J., Lovell-Badge, R. & Clinton, M. (2014) Gonadal asymmetry and sex determination in birds. Sexual Development 8: 227–242.", url: "https://doi.org/10.1159/000358406" },
  ohioline: { short: "Ohio State University, The making of an egg", full: "Ohio State University Extension (CFAES Knowledge Hub) The making of an egg. Fact sheet VME-0021.", url: "https://ohioline.osu.edu/factsheet/vme-0021" },
  herrera2013: { short: "Herrera et al. 2013", full: "Herrera, A.M. et al. (2013) Developmental basis of phallus reduction during bird evolution. Current Biology 23: 1065–1074.", url: "https://doi.org/10.1016/j.cub.2013.04.062" },
  brennan2007: { short: "Brennan et al. 2007", full: "Brennan, P.L.R. et al. (2007) Coevolution of male and female genital morphology in waterfowl. PLoS ONE 2: e418.", url: "https://doi.org/10.1371/journal.pone.0000418" },
  gillespie2011: { short: "Gillespie et al. 2011", full: "Gillespie, M.J. et al. (2011) Histological and global gene expression analysis of the 'lactating' pigeon crop. BMC Genomics 12: 452.", url: "https://doi.org/10.1186/1471-2164-12-452" },
  "barnowltrust-pellets": { short: "Barn Owl Trust, pellet analysis", full: "Barn Owl Trust. Barn Owl pellet analysis and dissection.", url: "https://www.barnowltrust.org.uk/barn-owl-facts/barn-owl-pellet-analysis/" },
  starck1998: { short: "Starck & Ricklefs 1998", full: "Starck, J.M. & Ricklefs, R.E. (eds) (1998) Avian Growth and Development: Evolution within the Altricial–Precocial Spectrum. Oxford University Press.", url: "https://doi.org/10.1093/oso/9780195106084.001.0001" },
  kiat2019: { short: "Kiat et al. 2019", full: "Kiat, Y., Izhaki, I. & Sapir, N. (2019) The effects of long-distance migration on the evolution of moult strategies in Western-Palearctic passerines. Biological Reviews 94: 700–720.", url: "https://doi.org/10.1111/brv.12474" },
  morrison2015: { short: "Morrison et al. 2015", full: "Morrison, C.A., Baillie, S.R., Clark, J.A., Johnston, A., Leech, D.I. & Robinson, R.A. (2015) Flexibility in the timing of post-breeding moult in passerines in the UK. Ibis 157: 340–350.", url: "https://doi.org/10.1111/ibi.12234" },
  // ---- evolution ----
  jarvis2014: { short: "Jarvis et al. 2014", full: "Jarvis, E.D. et al. (2014) Whole-genome analyses resolve early branches in the tree of life of modern birds. Science 346: 1320–1331.", url: "https://doi.org/10.1126/science.1253451" },
  prum2015: { short: "Prum et al. 2015", full: "Prum, R.O. et al. (2015) A comprehensive phylogeny of birds (Aves) using targeted next-generation DNA sequencing. Nature 526: 569–573.", url: "https://doi.org/10.1038/nature15697" },
  oliveros2019: { short: "Oliveros et al. 2019", full: "Oliveros, C.H. et al. (2019) Earth history and the passerine superradiation. PNAS 116: 7916–7925.", url: "https://doi.org/10.1073/pnas.1813206116" },
  clarke2005: { short: "Clarke et al. 2005", full: "Clarke, J.A., Tambussi, C.P., Noriega, J.I., Erickson, G.M. & Ketcham, R.A. (2005) Definitive fossil evidence for the extant avian radiation in the Cretaceous. Nature 433: 305–308.", url: "https://doi.org/10.1038/nature03150" },
  ksepka2013: { short: "Ksepka et al. 2013", full: "Ksepka, D.T. et al. (2013) Fossil evidence of wing shape in a stem relative of swifts and hummingbirds (Aves, Pan-Apodiformes). Proceedings of the Royal Society B 280: 20130580.", url: "https://doi.org/10.1098/rspb.2013.0580" },
  // ---- UK status ----
  bocc5: { short: "Stanbury et al. 2021 (BoCC5)", full: "Stanbury, A. et al. (2021) The status of our bird populations: the fifth Birds of Conservation Concern in the United Kingdom, Channel Islands and Isle of Man and second IUCN Red List assessment of extinction risk for Great Britain. British Birds 114: 723–747.", url: "https://www.bto.org/our-work/science/publications/reports/birds-of-conservation-concern/bocc5" },
  // ---- species papers ----
  payne1971: { short: "Payne 1971", full: "Payne, R.S. (1971) Acoustic location of prey by barn owls (Tyto alba). Journal of Experimental Biology 54: 535–573.", url: "https://doi.org/10.1242/jeb.54.3.535" },
  knudsen1979: { short: "Knudsen & Konishi 1979", full: "Knudsen, E.I. & Konishi, M. (1979) Mechanisms of sound localization in the barn owl (Tyto alba). Journal of Comparative Physiology 133: 13–21.", url: "https://doi.org/10.1007/BF00663106" },
  wiltschko1972: { short: "Wiltschko & Wiltschko 1972", full: "Wiltschko, W. & Wiltschko, R. (1972) Magnetic compass of European robins. Science 176: 62–64.", url: "https://doi.org/10.1126/science.176.4030.62" },
  xu2021: { short: "Xu et al. 2021", full: "Xu, J. et al. (2021) Magnetic sensitivity of cryptochrome 4 from a migratory songbird. Nature 594: 535–540.", url: "https://doi.org/10.1038/s41586-021-03618-9" },
  hunt1998: { short: "Hunt et al. 1998", full: "Hunt, S., Bennett, A.T.D., Cuthill, I.C. & Griffiths, R. (1998) Blue tits are ultraviolet tits. Proceedings of the Royal Society B 265: 451–455.", url: "https://doi.org/10.1098/rspb.1998.0316" },
  andersson1998: { short: "Andersson et al. 1998", full: "Andersson, S., Örnborg, J. & Andersson, M. (1998) Ultraviolet sexual dimorphism and assortative mating in blue tits. Proceedings of the Royal Society B 265: 445–450.", url: "https://doi.org/10.1098/rspb.1998.0315" },
  perrins1991: { short: "Perrins 1991", full: "Perrins, C.M. (1991) Tits and their caterpillar food supply. Ibis 133 (suppl. 1): 49–54.", url: "https://doi.org/10.1111/j.1474-919X.1991.tb07668.x" },
  hedenstrom2016: { short: "Hedenström et al. 2016", full: "Hedenström, A. et al. (2016) Annual 10-month aerial life phase in the common swift Apus apus. Current Biology 26: 3066–3070.", url: "https://doi.org/10.1016/j.cub.2016.09.014" },
  jung2016: { short: "Jung et al. 2016", full: "Jung, J.-Y. et al. (2016) Structural analysis of the tongue and hyoid apparatus in a woodpecker. Acta Biomaterialia 37: 1–13.", url: "https://doi.org/10.1016/j.actbio.2016.03.030" },
  viitala1995: { short: "Viitala et al. 1995", full: "Viitala, J., Korpimäki, E., Palokangas, P. & Koivula, M. (1995) Attraction of kestrels to vole scent marks visible in ultraviolet light. Nature 373: 425–427.", url: "https://doi.org/10.1038/373425a0" },
  ballerini2008: { short: "Ballerini et al. 2008", full: "Ballerini, M. et al. (2008) Interaction ruling animal collective behavior depends on topological rather than metric distance: evidence from a field study. PNAS 105: 1232–1237.", url: "https://doi.org/10.1073/pnas.0711437105" },
  prior2008: { short: "Prior et al. 2008", full: "Prior, H., Schwarz, A. & Güntürkün, O. (2008) Mirror-induced behavior in the magpie (Pica pica): evidence of self-recognition. PLoS Biology 6: e202.", url: "https://doi.org/10.1371/journal.pbio.0060202" },
  emery2004: { short: "Emery & Clayton 2004", full: "Emery, N.J. & Clayton, N.S. (2004) The mentality of crows: convergent evolution of intelligence in corvids and apes. Science 306: 1903–1907.", url: "https://doi.org/10.1126/science.1098410" },
  charmantier2008: { short: "Charmantier et al. 2008", full: "Charmantier, A. et al. (2008) Adaptive phenotypic plasticity in response to climate change in a wild bird population. Science 320: 800–803.", url: "https://doi.org/10.1126/science.1157174" },
  partecke2006: { short: "Partecke et al. 2006", full: "Partecke, J., Schwabl, I. & Gwinner, E. (2006) Stress and the city: urbanization and its effects on the stress physiology in European blackbirds. Ecology 87: 1945–1952.", url: "https://doi.org/10.1890/0012-9658(2006)87[1945:SATCUA]2.0.CO;2" },
  thorpe1958: { short: "Thorpe 1958", full: "Thorpe, W.H. (1958) The learning of song patterns by birds, with especial reference to the song of the chaffinch Fringilla coelebs. Ibis 100: 535–570.", url: "https://doi.org/10.1111/j.1474-919X.1958.tb07960.x" },
  tucker1998: { short: "Tucker 1998", full: "Tucker, V.A. (1998) Gliding flight: speed and acceleration of ideal falcons during diving and pull out. Journal of Experimental Biology 201: 403–414.", url: "https://doi.org/10.1242/jeb.201.3.403" },
  // ---- other vertebrate skeletons (Study bone quiz) ----
  kardong2019: { short: "Kardong 2019", full: "Kardong, K.V. (2019) Vertebrates: Comparative Anatomy, Function, Evolution, 8th edn. McGraw-Hill Education.", url: "https://search.worldcat.org/title/Vertebrates-:-comparative-anatomy-function-evolution-(8th-ed.)/oclc/1227422618" },
  helfman2009: { short: "Helfman et al. 2009", full: "Helfman, G.S., Collette, B.B., Facey, D.E. & Bowen, B.W. (2009) The Diversity of Fishes: Biology, Evolution, and Ecology, 2nd edn. Wiley-Blackwell.", url: "https://www.wiley.com/en-us/The+Diversity+of+Fishes:+Biology,+Evolution,+and+Ecology,+2nd+Edition-p-x000423054" },
  duellman1994: { short: "Duellman & Trueb 1994", full: "Duellman, W.E. & Trueb, L. (1994) Biology of Amphibians. Johns Hopkins University Press.", url: "https://search.worldcat.org/title/Biology-of-amphibians/oclc/28413191" },
  pianka2003: { short: "Pianka & Vitt 2003", full: "Pianka, E.R. & Vitt, L.J. (2003) Lizards: Windows to the Evolution of Diversity. University of California Press.", url: "https://doi.org/10.1525/california/9780520234017.001.0001" },
};

const btoName: Record<string, string> = {};
/** BTO BirdFacts and RSPB species pages, opened 14 Dec 2026. */
export function speciesRefs(slug: string, name: string, rspbSlug = slug): Record<string, Ref> {
  btoName[slug] = name;
  return {
    ["bto-" + slug]: { short: "BTO BirdFacts: " + name, full: "British Trust for Ornithology. BirdFacts: " + name + ". Accessed 14 December 2026.", url: "https://www.bto.org/understanding-birds/birdfacts/" + slug },
    ["rspb-" + slug]: { short: "RSPB: " + name, full: "RSPB. " + name + " (species page). Accessed 14 December 2026.", url: "https://www.rspb.org.uk/birds-and-wildlife/" + rspbSlug },
  };
}

export const refLibrary: Record<string, Ref> = lib;

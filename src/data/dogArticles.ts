/**
 * Two focused Detection Dogs articles, linked from the Canine Conservation Research page.
 * Text uses [[key]] citation markers (numbered in order of first use by makeCiter).
 * Every paper below was found through OpenAlex and its DOI resolves at doi.org (checked 17 Dec 2026);
 * the numbers quoted come from the paper's own abstract. Keys that already exist in dogResearch.ts are reused.
 */
import { dogRefs } from "./dogResearch";
import type { Ref } from "./biology/refs";

export const articleRefs: Record<string, Ref> = {
  ...dogRefs,
  dematteo2019: { short: "DeMatteo et al. 2019", full: "DeMatteo KE, Davenport B, Wilson LE (2019). Back to the basics with conservation detection dogs: fundamentals for success. Wildlife Biology 2019(1).", url: "https://doi.org/10.2981/wlb.00584" },
  caldicott2024: { short: "Caldicott et al. 2024", full: "Caldicott L, Pike TW, Zulch H, Mills DS, Williams FJ (2024). Odour generalisation and detection dog training. Animal Cognition 27: 73.", url: "https://doi.org/10.1007/s10071-024-01907-0" },
  matthew2021: { short: "Matthew & Relton 2021", full: "Matthew EE, Relton C (2021). Training methodology for canine scent detection of a critically endangered lagomorph: a conservation case study. Folia Zoologica 69(3): 20092.1.", url: "https://doi.org/10.25225/jvb.20092" },
  jamieson2018a: { short: "Jamieson et al. 2018a", full: "Jamieson LTJ, Baxter GS, Murray PJ (2018). You are not my handler! Impact of changing handlers on dogs' behaviours and detection performance. Animals 8(10): 176.", url: "https://doi.org/10.3390/ani8100176" },
  jamieson2018b: { short: "Jamieson et al. 2018b", full: "Jamieson LTJ, Baxter GS, Murray PJ (2018). Who's a good handler? Important skills and personality profiles of wildlife detection dog handlers. Animals 8(12): 222.", url: "https://doi.org/10.3390/ani8120222" },
  lit2011: { short: "Lit et al. 2011", full: "Lit L, Schweitzer JB, Oberbauer AM (2011). Handler beliefs affect scent detection dog outcomes. Animal Cognition 14: 387–394.", url: "https://doi.org/10.1007/s10071-010-0373-2" },
  dematteo2018: { short: "DeMatteo et al. 2018", full: "DeMatteo KE, Blake LW, Young JK, Davenport B (2018). How behavior of nontarget species affects perceived accuracy of scat detection dog surveys. Scientific Reports 8: 13830.", url: "https://doi.org/10.1038/s41598-018-32244-1" },
  thomas2020: { short: "Thomas et al. 2020", full: "Thomas M, Baker L, Beattie JR, Baker AM (2020). Determining the efficacy of camera traps, live capture traps, and detection dogs for locating cryptic small mammals. Ecology and Evolution 10: 1054–1068.", url: "https://doi.org/10.1002/ece3.5972" },
  verschueren2025: { short: "Verschueren et al. 2025", full: "Verschueren S, Hofmann T, Schmidt-Küntzel A, et al. (2025). Combining detection dogs and camera traps improves minimally invasive population monitoring for the cheetah. Ecological Solutions and Evidence 6(1): e70004.", url: "https://doi.org/10.1002/2688-8319.70004" },
  hassler2026: { short: "Hassler et al. 2026", full: "Hassler KN, Sylvia A, Smith LJ (2026). Assessing survey techniques for eastern spotted skunks: camera traps, detection dogs, and scent lures. Wildlife Society Bulletin e70071.", url: "https://doi.org/10.1002/wsb.70071" },
  meek2014: { short: "Meek et al. 2014", full: "Meek PD, Ballard G, Fleming PJS, Schaefer M, Williams W, Falzon G (2014). Camera traps can be heard and seen by animals. PLoS ONE 9(10): e110832.", url: "https://doi.org/10.1371/journal.pone.0110832" },
};

export interface ArticleSection { id: string; heading: string; paras: string[] }
export interface DogArticle {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  lede: string;
  sections: ArticleSection[];
  takeaway: string;
}

export const dogArticles: DogArticle[] = [
  {
    slug: "how-a-conservation-detection-dog-is-trained",
    title: "How a conservation detection dog is trained",
    kicker: "Detection dogs · Training",
    summary: "What the research says about choosing a dog, teaching it a target scent, and testing the dog-and-handler team before it works on a real survey.",
    lede: "A conservation detection dog is not just a dog with a good nose. Research on how these teams are built shows that choosing the dog, teaching the scent, and training the person on the other end of the lead all matter.",
    sections: [
      {
        id: "choose",
        heading: "1. Choosing the dog",
        paras: [
          "A review by DeMatteo, Davenport and Wilson says it is incorrect to assume the success of detection surveys comes automatically from the dog's sense of smell. Instead, an accurate detection rate is linked to many details of dog-and-handler training. Selecting a dog should follow a clearly defined study design and balance olfactory ability, physical structure, energy level, personality and social traits [[dematteo2019]].",
          "That fits the pattern in the field: Samuel Wasser's team chooses dogs with a strong focus on objects, a high play drive and a willingness to work for a reward [[wasser2004]], and the University of Washington programme often finds its dogs in rescue shelters, choosing energetic dogs that are obsessed with playing ball, because the ball is their reward [[uwcc]].",
        ],
      },
      {
        id: "scent",
        heading: "2. Teaching the target scent",
        paras: [
          "In a case study on the critically endangered riverine rabbit, Matthew and Relton trained a dog using operant conditioning and a non-visual method, with only limited scent from roadkill specimens available. The dog achieved a 98% specificity rate towards the target scent, meaning it rarely alerted to anything else [[matthew2021]].",
          "A big challenge is that the odour of one sample is never exactly the same as the next. It varies with evaporation, degradation or being mixed with other smells. Caldicott and colleagues explain that generalisation, responding the same way to stimuli that are different but similar, is therefore crucial for working detection dogs, and their review flags training practices that could carry risks and areas where research is lacking [[caldicott2024]]. DeMatteo and colleagues likewise say training samples should vary enough in target and non-target species [[dematteo2019]].",
          "Even good training can be fooled by nature. DeMatteo and colleagues showed that other animals can alter a scat's genetic profile by urine-marking, eating it, or moving it, so a dog may be right to alert to a sample that later tests as the wrong species [[dematteo2018]].",
        ],
      },
      {
        id: "handler",
        heading: "3. Training the handler",
        paras: [
          "The person matters as much as the dog. In a survey of Australian and New Zealand wildlife detection dog handlers, the skill rated most important was the ability to read dog body language. The authors suggest a handler's personality may matter less than their training and the dog-handler bond [[jamieson2018b]].",
          "Changing the handler can cost accuracy. When nine scent-trained dogs were tested with a familiar and an unfamiliar handler, they had significantly higher sensitivity (p = 0.045) with the familiar handler, and with the unfamiliar one they showed more stress-related behaviours and were more distracted [[jamieson2018a]].",
          "Handlers' expectations also matter. In a test with 18 drug and explosive detection teams, handlers were falsely told that some search areas had marked scent locations. No area contained any scent, yet the teams made 225 incorrect responses, and handlers' beliefs that scent was present affected which dog behaviours they identified as alerts. The authors concluded that handler beliefs affect scent detection dog outcomes [[lit2011]].",
        ],
      },
      {
        id: "test",
        heading: "4. Testing before the real survey",
        paras: [
          "After training, DeMatteo and colleagues recommend testing trials that mimic field conditions, so that the team's accuracy is measured before the survey, and note that dog and handler need time to learn to read each other [[dematteo2019]]. In New Zealand, the Department of Conservation says it takes around 18 months of daily training for a dog-handler team to be certified [[doc]].",
        ],
      },
    ],
    takeaway: "Selection, scent training, handler skills and realistic testing all shape how reliable a detection dog is. See the main Canine Conservation Research page for how accurate the teams have been in the field.",
  },
  {
    slug: "detection-dogs-vs-camera-traps",
    title: "Detection dogs vs camera traps: what the accuracy studies show",
    kicker: "Detection dogs · Accuracy",
    summary: "Head-to-head and side-by-side studies of detection dogs and camera traps, from Vermont bears to Namibian cheetahs, and why the answer is often 'use both'.",
    lede: "Both tools find animals without needing to catch them, so which is better? The honest answer from the studies below is that it depends on the species, the place, and the question.",
    sections: [
      {
        id: "vermont",
        heading: "A classic comparison: bears, fishers and bobcats",
        paras: [
          "At 168 sites in Vermont, USA, scat detection dogs, remote cameras and hair snares were compared for black bears, fishers and bobcats. The dogs had the highest detection rates for all three species. The chance of a dog detecting the species in one visit to a site where it lived was 0.87 for black bears, 0.84 for fishers and 0.27 for bobcats. Dogs cost more per survey, but they were so efficient that they were the most cost-effective method [[long2007]].",
        ],
      },
      {
        id: "hidden",
        heading: "Finding what cameras had missed",
        paras: [
          "In eastern Australia, Thomas and colleagues compared Elliott traps and white-flash camera traps for small mammals. Camera traps gave higher detection probabilities than Elliott traps for all four species. They also did a preliminary test of a conservation detection dog searching for scat of a threatened carnivorous marsupial, Antechinus arktos. The dog indicated 31 times, and cameras later confirmed the species at all 3 of the indication locations they checked [[thomas2020]].",
          "More striking, the dog indicated twice in Border Ranges National Park, where specimens from the 1980s and 1990s show the species once lived. Five to ten years of Elliott trapping and cameras there had caught none, but cameras placed afterwards confirmed the species at those sites. The authors say this shows detection dogs can be highly effective for threatened, cryptic species at low density [[thomas2020]]. It is a small, preliminary survey, so treat it as a proof of concept.",
        ],
      },
      {
        id: "cheetah",
        heading: "Better together: cheetahs in Namibia",
        paras: [
          "Cheetahs range widely and are often missed. Verschueren and colleagues surveyed a population in central east Namibia with detection dogs, road searches and camera traps. Detection dogs found cheetah scat at twice the rate of tracks (5 versus 2.5 per 100 km). A single camera trap per sampling unit on roads had a low detection probability (p = 0.167), but placing cameras at marking sites found through the dog survey raised it (p = 0.244), and using several camera stations per unit and pooling their detections raised it much further (p = 0.348 to 0.750) [[verschueren2025]].",
          "The authors estimated the minimum effort to reliably detect cheetahs in a 256 km² unit as 45 km or 10 hours of walking, 123 km or 5 hours of driving, or 150 nights of camera trapping, and concluded that combining dogs with cameras can efficiently map where cheetahs live [[verschueren2025]].",
        ],
      },
      {
        id: "tie",
        heading: "Sometimes it is a tie",
        paras: [
          "In Florida's Ocala National Forest, Hassler and colleagues surveyed eastern spotted skunks with camera traps at 16 sites and a detection dog at 20 sites. Skunks were detected at 5 camera sites and 2 dog sites, but the difference in detection probability was not significant, and it was low for every method (0.20 to 0.22). The authors say the methods could be used interchangeably to fit a site or study design, with a combination giving the most complete picture [[hassler2026]].",
        ],
      },
      {
        id: "caveats",
        heading: "Why neither tool is perfect",
        paras: [
          "Cameras are not neutral observers. Meek and colleagues tested 12 camera trap models and found they produce sounds within the hearing range of most mammals, and light that many species can see, so some animals may notice and respond to them [[meek2014]].",
          "Dogs have limits too. A 2024 critical review found reported sensitivity ranged from 23.8% to 100% and precision from 27% to 100%, depending on the target odour, training, search method, environment, handler and the dog itself [[mckeague2024]]. A blinded trial at wind turbines also found that dogs found 73% of bat carcasses against 20% for people, but the authors still recommend testing every team at every site [[mathews2013]]. The largest review of the field found that detection dogs usually worked more effectively than other monitoring methods [[grimm2021]].",
        ],
      },
    ],
    takeaway: "Dogs often find more, and can find animals cameras miss, but cameras are cheap to leave running and can confirm what the dog found. The best surveys increasingly use both.",
  },
];

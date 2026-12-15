/**
 * Shared, sourced explanations reused across bird pages so the general biology is consistent.
 * Every claim here is backed by the reference keys it cites (see refs.ts).
 */
import btoFacts from "./btoFacts.json";
type F = Record<string, Record<string, string | null>>;
const bf = (slug: string) => (btoFacts as F)[slug] ?? {};
const lc = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

export const evoPasserine = (name: string) =>
  "The " + lc(name) + " is a passerine, or perching bird. Passerines make up more than half of all living bird species; a genome-scale study traces their origin to the Australian region around 47 million years ago, followed by a spread across the world [[oliveros2019]]. On the wider family tree, passerines' closest relatives are the parrots, with falcons the next branch out [[jarvis2014|prum2015]].";

export const anatomyGeneral = (name: string) =>
  "Like all flying birds, the " + lc(name) + " is built around a rigid, fused frame: the synsacrum locks the lower spine to the pelvis, the pygostyle anchors the tail, and the deep keel on the breastbone gives the flight muscles somewhere to pull from [[proctor1993]]. Bird bones are not lighter by weight than a mammal's. They are actually denser, which lets a thin-walled skeleton stay stiff and strong [[dumont2010]].";

export const musclesGeneral =
  "Flight is powered by two breast muscles. The big pectoralis pulls the wing down, while the smaller supracoracoideus, tucked underneath it, raises the wing through a tendon that runs over the shoulder like a rope over a pulley [[poore1997]].";

export const breathingGeneral =
  "Birds breathe very differently from us. Air sacs work like bellows, pushing air through rigid lungs in one direction, and each parcel of air takes two full breaths to pass through [[brown1997]]. Small hooks on the ribs, the uncinate processes, act as levers for the breathing muscles [[codd2005]].";

export const syrinxGeneral =
  "The sound comes from the syrinx, a voice box deep in the chest where the windpipe splits in two. Air flowing through it sets soft tissues vibrating, the same basic physics a mammal's larynx uses [[elemans2015]].";

export const songLearning =
  "In songbirds studied closely, such as the chaffinch, youngsters have to hear adults singing to develop a normal song [[thorpe1958]].";

export const digestionGeneral =
  "Birds have no teeth. Food is softened by acid and enzymes in the proventriculus, then ground up by the muscular gizzard [[svihus2014]].";

export const featherGeneral =
  "Each flight feather is a branching structure: barbs come off the central shaft, and tiny hooked barbules zip neighbouring barbs together into a smooth, airtight vane [[prum2002]].";

export const moultResident = (name: string) =>
  "Feathers wear out, so they are replaced in a moult. UK ringing data show that small songbirds usually moult after breeding, with the timing flexing according to how late the season ran [[morrison2015]]. For the " + lc(name) + ", that means a scruffy, quiet spell in late summer.";

export const moultMigrant = (name: string) =>
  "Long-distance migrants face a timing problem: moulting takes energy, and so does a migration of thousands of kilometres. A review of European songbirds found that long-distance migrants are more likely to moult some or all of their feathers in their winter quarters rather than before leaving [[kiat2019]], something worth knowing when you see a " + lc(name) + " in autumn.";

export const reproGeneral =
  "In most birds the female has only one working ovary and oviduct, on the left side; the right one stays small [[guioli2014]]. Most male birds have no penis at all. Sperm passes across when the two cloacae touch, the 'cloacal kiss' [[herrera2013]].";

export const eggGeneral =
  "An egg is built on a conveyor belt. Yolk released by the ovary is caught by the funnel-shaped infundibulum, wrapped in egg white in the magnum, given its shell membranes in the isthmus, and spends most of its time in the shell gland. In a laying hen the whole trip takes about 24 to 26 hours [[ohioline]]; wild birds follow the same route, though timings vary.";

export const altricialGeneral =
  "Birds sit on a spectrum from altricial chicks, which hatch blind, nearly naked and helpless, to precocial chicks, which hatch downy with open eyes and can walk within hours [[starck1998]].";

/** Diagram notes built from the species' BTO BirdFacts measurements. */
export function autoNotes(slug: string, name: string) {
  const f = bf(slug);
  const k = " [[bto-" + slug + "]]";
  const n = lc(name);
  const body: Record<string, string> = {};
  const skeleton: Record<string, string> = {};
  const wing: Record<string, string> = {};
  if (f.clutch) body.ovary = "A " + n + " typically lays " + f.clutch + (f.firstLay ? ", with the first eggs on average around " + f.firstLay.replace(/ \(.*/, "") : "") + "." + k;
  if (f.egg) body["shell-gland"] = "A " + n + " egg measures about " + f.egg.replace("x", " × ") + "; its shell and colour are added here." + k;
  if (f.incubation) body.infundibulum = "Fertilisation happens here. Once the clutch is laid, incubation takes " + f.incubation + "." + k;
  if (f.weight) skeleton.keel = "An adult " + n + " weighs about " + f.weight.replace(/±[\d.]+/, "").replace(/ \(.*/, "") + ", and the muscles anchored to this keel have to lift all of it." + k;
  if (f.wing) wing.primaries = "Ringers measure wing length from the bend of the wing to the tip of the longest primary. For the " + n + " the average is " + f.wing.replace(/±[\d.]+/, "").replace(/ \(.*/, "") + "." + k;
  return { body, skeleton, wing };
}

/** Trail diagrams and practice scenarios for reading mammal gaits. */

export type GaitId = "walk" | "trot" | "bound" | "gallop" | "waddle";

export type Gait = {
  id: GaitId;
  title: string;
  animals: string;
  summary: string;
  stride: string;
  straddle: string;
};

export const gaits: Gait[] = [
  { id: "walk", title: "Direct-register walk", animals: "Fox, deer, cat", summary: "The hind foot lands in the print left by the front foot on the same side, so the trail looks like a single neat line of tracks.", stride: "Moderate: each step is about one body length apart.", straddle: "Narrow: left and right prints sit close to the midline." },
  { id: "trot", title: "Trot", animals: "Dog, fox", summary: "Diagonal pairs move together. The trail is still fairly straight, but prints are a little more spaced than a slow walk.", stride: "Longer than a walk; the animal covers ground efficiently.", straddle: "Still fairly narrow, though a dog's trail is often wider and messier than a fox trot." },
  { id: "bound", title: "Bound", animals: "Stoat, weasel, pine marten", summary: "Both hind feet land together ahead of the front feet, leaving paired groups with a gap, then another pair.", stride: "The gap between groups is the bound length.", straddle: "The two prints in each pair sit side by side." },
  { id: "gallop", title: "Gallop / lope", animals: "Rabbit, hare, squirrel", summary: "Hind feet swing forward and land ahead of the smaller front feet, often in a C-shaped or 2-and-2 pattern.", stride: "Long leaps, especially in a hare.", straddle: "Hind prints are larger and sit in front of the front prints." },
  { id: "waddle", title: "Waddle / pace", animals: "Badger, hedgehog", summary: "The body rolls, so left and right prints sit well apart and the trail looks wide and slightly pigeon-toed.", stride: "Short steps for the animal's size.", straddle: "Wide: this is the clearest clue for a waddle." },
];

export type GaitScenario = {
  id: string;
  prompt: string;
  answer: GaitId;
  why: string;
};

export const gaitScenarios: GaitScenario[] = [
  { id: "g1", prompt: "A neat single line of fox-like paw prints, each hind foot landing exactly in the front print. The trail runs straight along a field edge.", answer: "walk", why: "Direct register: fox, deer and cats often walk this way, placing the hind foot in the front print." },
  { id: "g2", prompt: "Paired prints, two by two, with a clear gap, then another pair. The animal is small and the trail dives into a stone wall.", answer: "bound", why: "Mustelids such as stoats and weasels bound, leaving paired groups." },
  { id: "g3", prompt: "Large hind prints land in front of smaller front prints, in long leaps across snow.", answer: "gallop", why: "Rabbits, hares and squirrels gallop with the hind feet overtaking the front feet." },
  { id: "g4", prompt: "A wide trail: five-toed prints well apart, claws printing ahead, as if the animal rolled from side to side.", answer: "waddle", why: "Badgers and hedgehogs waddle, so the straddle is wide." },
  { id: "g5", prompt: "A fairly straight trail of four-toed prints, slightly longer steps than a walk, diagonal feet moving together.", answer: "trot", why: "Dogs and foxes often trot, keeping a narrow, efficient trail." },
  { id: "g6", prompt: "Tiny five-toed prints, a wide waddling track across a lawn, with insect-rich droppings nearby.", answer: "waddle", why: "Hedgehogs leave a wide, short-striding waddle." },
  { id: "g7", prompt: "Two-toed cloven prints in a straight line, hind hoof slotting into the front hoof mark.", answer: "walk", why: "Deer often walk in direct register." },
  { id: "g8", prompt: "A squirrel trail: small front prints, larger hind prints landing ahead, hopping between trees.", answer: "gallop", why: "Squirrels bound or gallop, hind feet landing in front of the front feet." },
];

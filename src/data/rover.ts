/**
 * Elsa's own Rover dog-sitting card (an ad for her own service).
 * Set promoCode when she has one; leave it empty to hide the code line.
 */
export const rover = {
  profileUrl: "https://www.rover.com/sit/elsam43168",
  promoCode: "",
  /** Owner-facing offer from Rover (profile link: £15 off a new customer's first booking). Empty = hidden. */
  offer: "Use my profile link to get £15 off your first Rover booking.",
  offerTerms: "New customers; Rover's terms apply.",
  location: "Based in Oxfordshire.",
};

/** Dog-related posts (conservation detection dogs) that show the card near the end. Max one card per page. */
export const roverPosts = new Set<string>([
  "sunda-pangolin-trafficking-detection-dogs",
  "snow-leopard-mountain-ghost",
]);

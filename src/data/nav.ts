/** Grouped site navigation used by the desktop header and the mobile Menu drawer. */

export type NavLink = { href: string; label: string; id: string; mobile?: boolean };
export type NavGroup = { id: string; label: string; items: NavLink[] };
export type NavItem =
  | { kind: "link"; href: string; label: string; id: string; search?: boolean }
  | { kind: "group"; id: string; label: string; items: NavLink[] };

export const navItems: NavItem[] = [
  { kind: "link", href: "/", label: "Home", id: "notes" },
  {
    kind: "group",
    id: "explore",
    label: "Explore",
    items: [
      { href: "/blog/", label: "All notes", id: "blog" },
      { href: "/natures-hub/", label: "Nature's Hub", id: "world" },
      { href: "/field-tools/", label: "Field Tools", id: "field" },
      { href: "/fungi/", label: "Fungi", id: "fungi" },
      { href: "/map/", label: "Map", id: "map" },
      { href: "/lookalikes/", label: "Lookalikes", id: "lookalikes", mobile: false },
      { href: "/seasonal/", label: "What to spot this month", id: "seasonal" },
      { href: "/sightings/", label: "Sightings log", id: "sightings" },
    ],
  },
  {
    kind: "group",
    id: "learn",
    label: "Learn",
    items: [
      { href: "/study/", label: "Study", id: "study" },
      { href: "/biology/", label: "Biology", id: "biology" },
    ],
  },
  {
    kind: "group",
    id: "news",
    label: "News & Research",
    items: [
      { href: "/news/", label: "Daily news", id: "news" },
      { href: "/research/", label: "Research Library", id: "research" },
      { href: "/oxfordshire-notes/", label: "Oxfordshire notes", id: "oxfordshire-notes" },
      { href: "/canine-conservation-research/", label: "Canine Research", id: "dogs" },
      { href: "/detection-dogs-map/", label: "Detection dog map", id: "dogsmap" },
      { href: "/2026-in-conservation-science/", label: "2026 in Conservation Science", id: "year" },
    ],
  },
  { kind: "link", href: "/about/", label: "About", id: "about" },
  { kind: "link", href: "/search/", label: "Search", id: "search", search: true },
];

export const fieldTools = [
  { href: "/field-tools/scent-lab/", title: "Detection Dog Scent Lab", blurb: "Watch a scent plume drift on the wind, follow a dog's search pattern, and try a short double-blind trial." },
  { href: "/field-tools/compare/", title: "Compare Any Two Species", blurb: "Pick any two species on Earth and see photos, taxonomy, IUCN status, range, seasonality and calls side by side." },
  { href: "/field-tools/sounds/", title: "Sounds of All Life", blurb: "Listen to research-grade iNaturalist recordings of frogs, insects, mammals, bats and birds." },
  { href: "/field-tools/id-keys/", title: "Step-by-Step ID Keys", blurb: "One clear question at a time: who left this sign, which fungus is this, and which tree is this?" },
  { href: "/field-tools/gaits/", title: "Tracker Trails — Reading Gaits", blurb: "Learn to read a whole trail of tracks: walk, trot, bound, gallop and waddle, then try a short practice." },
  { href: "/field-tools/tree-of-life/", title: "Tree of Life Path", blurb: "Follow a species from kingdom to species, meet its cousins, and jump to matching Wild Nature Guide notes." },
  { href: "/field-tools/activity-planner/", title: "Dawn, Dusk & Night Activity Planner", blurb: "See today's dawn chorus, daytime, dusk and night windows, plus moon phase, for Oxford or your own location." },
] as const;

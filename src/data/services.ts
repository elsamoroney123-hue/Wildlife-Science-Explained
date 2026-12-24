/** Local and remote services offered by Elsa. Prices are illustrative starting guides only. */

export const services = [
  {
    id: "talks",
    title: "Wildlife & Birdsong Talks",
    where: "Oxfordshire and online UK-wide",
    summary:
      "Friendly, science-based talks for schools, Scouts, U3A, community groups and businesses, covering local birdsong, Oxfordshire wildlife and conservation stories.",
    guide: "Typical UK group talks start around £50–£150+ depending on group and format — request a quote.",
  },
  {
    id: "guides",
    title: "Custom Guest Wildlife Guides (Printed + QR)",
    where: "Cotswolds and Oxfordshire holiday lets, cabins, glamping and farm stays",
    summary:
      "A custom local wildlife guide for your guests, built on Wild Nature Guide. A printed copy sits in the property, and a QR code links to seasonal updates on the site so the notes can stay current through the year.",
    guide: "Enquire for a quote (illustrative guide £150–£350 per property).",
  },
  {
    id: "dogs",
    title: "Dog Scentwork & Wildlife-Safe Enrichment",
    where: "Oxfordshire",
    summary:
      "Scentwork and enrichment that keeps dogs busy without putting local wildlife at risk. Dog sitting is booked separately on Rover.",
    guide: "Enquire for a quote. Dog sitting on Rover from £16/night.",
  },
  {
    id: "remote",
    title: "Remote Ecological Data, SOP Admin & Wildlife Writing",
    where: "Online UK-wide",
    summary:
      "Tidying survey spreadsheets, drafting SOPs and checklists, preparing TVERC or iRecord data, and writing science-based wildlife articles.",
    guide: "Enquire for a quote.",
  },
] as const;

export type ServiceId = (typeof services)[number]["id"];

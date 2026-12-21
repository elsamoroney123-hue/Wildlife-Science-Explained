/** Instant first-paint data for Compare starter pairs. Live APIs still fill the rest of each card. */

export type CompareStarter = {
  inatId: number;
  gbifKey: number;
  canonicalName: string;
  scientificName: string;
  commonName: string;
  photo: string;
  taxonomy: string;
};

export const COMPARE_STARTERS: Record<string, CompareStarter> = {
  "Vulpes vulpes": {
    inatId: 42069,
    gbifKey: 5219243,
    canonicalName: "Vulpes vulpes",
    scientificName: "Vulpes vulpes",
    commonName: "Red Fox",
    photo: "/images/natures-hub/42069.webp",
    taxonomy: "Animalia › Chordata › Mammalia › Carnivora › Canidae",
  },
  "Vulpes lagopus": {
    inatId: 233598,
    gbifKey: 5219303,
    canonicalName: "Vulpes lagopus",
    scientificName: "Vulpes lagopus",
    commonName: "Arctic Fox",
    photo: "https://inaturalist-open-data.s3.amazonaws.com/photos/64217530/medium.jpg",
    taxonomy: "Animalia › Chordata › Mammalia › Carnivora › Canidae",
  },
  "Erithacus rubecula": {
    inatId: 13094,
    gbifKey: 2492462,
    canonicalName: "Erithacus rubecula",
    scientificName: "Erithacus rubecula",
    commonName: "European Robin",
    photo: "/images/natures-hub/13094.webp",
    taxonomy: "Animalia › Chordata › Aves › Passeriformes › Muscicapidae",
  },
  "Turdus migratorius": {
    inatId: 12727,
    gbifKey: 9510564,
    canonicalName: "Turdus migratorius",
    scientificName: "Turdus migratorius",
    commonName: "American Robin",
    photo: "/images/natures-hub/12727.webp",
    taxonomy: "Animalia › Chordata › Aves › Passeriformes › Turdidae",
  },
  "Amanita muscaria": {
    inatId: 48715,
    gbifKey: 8168319,
    canonicalName: "Amanita muscaria",
    scientificName: "Amanita muscaria",
    commonName: "Fly Agaric",
    photo: "/images/natures-hub/48715.webp",
    taxonomy: "Fungi › Basidiomycota › Agaricomycetes › Agaricales › Amanitaceae",
  },
  "Amanita phalloides": {
    inatId: 52135,
    gbifKey: 5240325,
    canonicalName: "Amanita phalloides",
    scientificName: "Amanita phalloides",
    commonName: "Death Cap",
    photo: "https://inaturalist-open-data.s3.amazonaws.com/photos/111266235/medium.jpg",
    taxonomy: "Fungi › Basidiomycota › Agaricomycetes › Agaricales › Amanitaceae",
  },
  "Tyto alba": {
    inatId: 20445,
    gbifKey: 2497921,
    canonicalName: "Tyto alba",
    scientificName: "Tyto alba",
    commonName: "Western Barn Owl",
    photo: "/images/natures-hub/20445.webp",
    taxonomy: "Animalia › Chordata › Aves › Strigiformes › Tytonidae",
  },
  "Strix aluco": {
    inatId: 19898,
    gbifKey: 9282206,
    canonicalName: "Strix aluco",
    scientificName: "Strix aluco",
    commonName: "Tawny Owl",
    photo: "/images/natures-hub/19898.webp",
    taxonomy: "Animalia › Chordata › Aves › Strigiformes › Strigidae",
  },
};

export const starterByName = (name: string): CompareStarter | undefined => COMPARE_STARTERS[name.trim()];

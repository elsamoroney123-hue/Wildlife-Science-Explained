export const categories = [
  { id: "birds", label: "Birds" },
  { id: "mammals", label: "Mammals" },
  { id: "insects", label: "Insects" },
  { id: "amphibians-reptiles", label: "Amphibians and reptiles" },
  { id: "fish", label: "Fish" },
  { id: "marine", label: "Marine life" },
  { id: "plants-habitats", label: "Plants and habitats" },
  { id: "ecology", label: "Ecology" },
  { id: "places", label: "Places" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

const categoryIds = new Set<string>(categories.map((category) => category.id));

export function isCategoryId(value: string): value is CategoryId {
  return categoryIds.has(value);
}

export function categoryLabel(id: CategoryId): string {
  return categories.find((category) => category.id === id)?.label ?? id;
}

import type { Person } from "@/lib/types/catalog";
import type { CategorySizeGuide, SizeGuidePlace } from "@/lib/types/sizeGuide";
import { getCategoryName } from "./category";
import { PEOPLE_OPTIONS } from "./personOptions";

const GENDERS: Record<Person, CategorySizeGuide["gender"]> = {
  men: "MEN",
  women: "WOMEN",
};

const TYPES: { type: SizeGuidePlace["type"]; name: string }[] = [
  { type: "cloth", name: "Clothes" },
  { type: "accessory", name: "Accessories" },
];

// Unisex tables are for both
export function getPersonGuides(
  guides: CategorySizeGuide[],
  person: Person,
): CategorySizeGuide[] {
  return guides.filter(
    ({ gender }) => gender === GENDERS[person] || gender === "UNISEX",
  );
}

// Men and Women, only with tables
export function getPeopleWithGuides(guides: CategorySizeGuide[]) {
  return PEOPLE_OPTIONS.filter(
    ({ value }) => getPersonGuides(guides, value).length > 0,
  );
}

// Always type and category: both types have OTHERS
export function getPlaceGuides(
  guides: CategorySizeGuide[],
  place: SizeGuidePlace,
): CategorySizeGuide[] {
  return guides.filter(
    ({ type, category }) => type === place.type && category === place.category,
  );
}

// The chosen category if it is in these tables, else the first one
export function pickPlace(
  guides: CategorySizeGuide[],
  chosen: SizeGuidePlace | null,
): SizeGuidePlace {
  return (chosen && getPlaceGuides(guides, chosen)[0]) ?? guides[0];
}

// Clothes and Accessories with their categories, each once; no empty group
export function getGuideGroups(guides: CategorySizeGuide[]) {
  return TYPES.map(({ type, name }) => {
    const ofType = guides.filter((guide) => guide.type === type);
    const categories = [...new Set(ofType.map(({ category }) => category))];
    const options = categories.map((value) => ({
      value,
      name: getCategoryName(value),
    }));
    return { type, name, options };
  }).filter(({ options }) => options.length > 0);
}

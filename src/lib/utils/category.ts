import { AccessoryCategory } from "@/lib/enums/accessories.enum";

// Names that can't be made from the value
const SPECIAL_NAMES: Record<string, string> = {
  [AccessoryCategory.BOTTLES_SHAKERS]: "Bottles & shakers",
};

// Category as customers read it: "SPORTS_BRAS" is "Sports bras"
export function getCategoryName(category: string): string {
  const words = category.replaceAll("_", " ").toLowerCase();
  return (
    SPECIAL_NAMES[category] ?? words.charAt(0).toUpperCase() + words.slice(1)
  );
}

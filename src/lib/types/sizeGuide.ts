export type SizeGuideRow = {
  size: string;
  values: (number | null)[]; // in cm, in the order of the measurements; null is an empty cell
};

export type SizeTable = {
  title: string; // "Shirts for men", or "This product"
  measurements: string[];
  rows: SizeGuideRow[];
};

// The size table of one product, from GET /product/:id/size-guide
export type SizeGuide = SizeTable & {
  isOwn: boolean; // false: the table of its category
};

// Both types have the category OTHERS, so a category is always these two
export type SizeGuidePlace = {
  type: "cloth" | "accessory";
  category: string;
};

// The table of a whole category, from GET /product/size-guides
export type CategorySizeGuide = SizeTable &
  SizeGuidePlace & { gender: "MEN" | "WOMEN" | "UNISEX" };

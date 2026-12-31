export type SizeGuideRow = {
  size: string;
  values: (number | null)[]; // in cm, in the order of the measurements; null is an empty cell
};

// The size table of one product, from GET /product/:id/size-guide
export type SizeGuide = {
  isOwn: boolean; // false: the table of its category
  title: string; // "Shirts for men", or "This product"
  measurements: string[];
  rows: SizeGuideRow[];
};

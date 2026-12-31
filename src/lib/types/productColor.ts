import type { ProductColor } from "../enums/product.enum";

export type SizeStock = {
  size: string;
  stock: number;
};

// One color of a product with its own photos and its own sizes with stock
export type ColorEntry<Variant extends SizeStock = SizeStock> = {
  color: ProductColor;
  images: string[];
  variants: Variant[];
};

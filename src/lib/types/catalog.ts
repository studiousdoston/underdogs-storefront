import type { Product } from "./product";

// The product lists of the shop: GET /product/clothes and /product/accessories
export type CatalogType = "clothes" | "accessories";

export type ProductSort = "newest" | "popular" | "price_asc" | "price_desc";

export type Person = "men" | "women"; // unisex products are in both

export type CatalogParams = {
  for?: Person;
  category?: string;
  sale?: true;
  sort: ProductSort;
  page: number;
  limit: number;
};

// One page of a product list, and how many products there are on all pages
export type ProductPage = {
  data: Product[];
  total: number;
};

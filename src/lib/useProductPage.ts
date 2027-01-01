import type { Product } from "@/lib/types/product";
import { useListPage, type LoadList } from "@/lib/useListPage";

const PRODUCTS_PER_PAGE = 8;

export type LoadProducts = LoadList<Product>;

// One page of a product list, see useListPage
export function useProductPage(load: LoadProducts) {
  const { items, ...list } = useListPage(load, { limit: PRODUCTS_PER_PAGE });
  return { ...list, products: items };
}

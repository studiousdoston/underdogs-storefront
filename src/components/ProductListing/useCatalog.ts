import { useCallback } from "react";
import { useProductPage } from "@/lib/useProductPage";
import { toCatalogFilter, type ShopFilters } from "@/lib/utils/shopFilters";
import type { ShopPage } from "@/lib/utils/shopPages";
import ProductService from "@/services/ProductService";

const productService = new ProductService();

// One page of the products with these filters
export function useCatalog(
  shopPage: ShopPage,
  { category, person, onlySale, sort }: ShopFilters,
) {
  const load = useCallback(
    (page: number, limit: number) => {
      const filters = { category, person, onlySale, sort };
      const params = { ...toCatalogFilter(shopPage, filters), page, limit };
      return productService.getCatalogPage(shopPage.type, params);
    },
    [shopPage, category, person, onlySale, sort],
  );

  return useProductPage(load);
}

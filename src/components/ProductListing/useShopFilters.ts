import { useSearchParams } from "react-router-dom";
import {
  clearShopFilters,
  parseShopFilters,
  toShopSearch,
  type ShopFilters,
} from "@/lib/utils/shopFilters";
import type { ShopPage } from "@/lib/utils/shopPages";

// The filters live in the URL (/women?category=LEGGINGS&sort=popular). A new
// filter drops the page, so it starts at page 1
export function useShopFilters(page: ShopPage) {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = parseShopFilters(searchParams, page);

  function setFilters(next: ShopFilters) {
    const search = toShopSearch(next);
    // The choice already shown is skipped, else Back would seem to do nothing
    if (search.toString() === toShopSearch(filters).toString()) return;
    setSearchParams(search);
  }

  return {
    filters,
    changeFilters: (changes: Partial<ShopFilters>) =>
      setFilters({ ...filters, ...changes }),
    clearFilters: () => setFilters(clearShopFilters(filters)),
  };
}

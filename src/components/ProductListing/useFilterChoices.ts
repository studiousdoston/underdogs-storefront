import { useAppSelector } from "@/hooks";
import type { ShopFilters } from "@/lib/utils/shopFilters";
import {
  getAllCategories,
  getMenuCategories,
  hasMenuSale,
  type ShopPage,
} from "@/lib/utils/shopPages";

// What the customer can choose on this page, from the menu data: everything if
// it could not be loaded, nothing yet while it loads. A filter that is on
// always shows, so it can be seen and changed
export function useFilterChoices(
  page: ShopPage,
  { category, onlySale }: ShopFilters,
) {
  const { menu, isAnswered } = useAppSelector((state) => state.menu);
  const known = menu ? getMenuCategories(page, menu) : [];
  const showAll = !menu && isAnswered;

  return {
    categories: getAllCategories(page).filter(
      (value) => showAll || value === category || known.includes(value),
    ),
    hasSale: onlySale || showAll || (!!menu && hasMenuSale(page, menu)),
  };
}

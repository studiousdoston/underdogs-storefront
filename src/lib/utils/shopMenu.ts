import type { Menu, MenuCollab, MenuLink } from "@/lib/types/menu";
import { getCategoryName } from "./category";
import { getShopUrl } from "./shopFilters";
import { getMenuCategories, hasMenuSale, type ShopPage } from "./shopPages";

// The categories with products, then "All men"
export function getCategoryLinks(page: ShopPage, menu: Menu): MenuLink[] {
  const categories = getMenuCategories(page, menu).map((category) => ({
    name: getCategoryName(category),
    url: getShopUrl(page, { category }),
  }));
  const all = { name: `All ${page.name.toLowerCase()}`, url: getShopUrl(page) };
  return [...categories, all];
}

// Sale only if something is on sale
export function getFeaturedLinks(page: ShopPage, menu: Menu): MenuLink[] {
  const links: MenuLink[] = [
    { name: "New", url: getShopUrl(page, { sort: "newest" }) },
    { name: "Best sellers", url: getShopUrl(page, { sort: "popular" }) },
  ];
  if (hasMenuSale(page, menu)) {
    const url = getShopUrl(page, { onlySale: true });
    links.push({ name: "Sale", url, isSale: true });
  }
  return links;
}

export function getCollabLink({ name, slug }: MenuCollab): MenuLink {
  return { name, url: `/collabs/${slug}` };
}

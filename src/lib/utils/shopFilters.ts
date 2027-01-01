import type { CatalogParams, Person, ProductSort } from "@/lib/types/catalog";
import { getAllCategories, type ShopPage } from "./shopPages";

export type ShopFilters = {
  category: string | null;
  person: Person | null; // only on pages with this filter
  onlySale: boolean;
  sort: ProductSort;
};

export const DEFAULT_SORT: ProductSort = "newest";

export const SORT_NAMES: Record<ProductSort, string> = {
  newest: "Newest",
  popular: "Popular",
  price_asc: "Price: Low to High",
  price_desc: "Price: High to Low",
};
export const PRODUCT_SORTS = Object.keys(SORT_NAMES) as ProductSort[];

const NO_FILTERS: ShopFilters = {
  category: null,
  person: null,
  onlySale: false,
  sort: DEFAULT_SORT,
};

const PEOPLE: Person[] = ["men", "women"];

// Only a known value gets through, never the raw one from the address
function findChoice<T extends string>(
  choices: T[],
  value: string | null,
): T | null {
  return choices.find((choice) => choice === value) ?? null;
}

// "?category=LEGGINGS&sort=popular" as filters; wrong values are ignored
export function parseShopFilters(
  params: URLSearchParams,
  page: ShopPage,
): ShopFilters {
  return {
    category: findChoice(getAllCategories(page), params.get("category")),
    person: page.hasPersonFilter ? findChoice(PEOPLE, params.get("for")) : null,
    onlySale: params.get("sale") === "true",
    sort: findChoice(PRODUCT_SORTS, params.get("sort")) ?? DEFAULT_SORT,
  };
}

// The address of these filters: only values in use, always page 1
export function toShopSearch(filters: ShopFilters): URLSearchParams {
  const { category, person, onlySale, sort } = filters;
  const params = new URLSearchParams();
  if (person) params.set("for", person);
  if (category) params.set("category", category);
  if (onlySale) params.set("sale", "true");
  if (sort !== DEFAULT_SORT) params.set("sort", sort);
  return params;
}

// The address of a shop page with these filters: "/women?category=LEGGINGS"
export function getShopUrl(
  page: ShopPage,
  filters: Partial<ShopFilters> = {},
): string {
  const search = toShopSearch({ ...NO_FILTERS, ...filters }).toString();
  return search ? `${page.path}?${search}` : page.path;
}

// The same filters for the backend, without the page
export function toCatalogFilter(
  page: ShopPage,
  { category, person, onlySale, sort }: ShopFilters,
): Omit<CatalogParams, "page" | "limit"> {
  return {
    for: page.person ?? person ?? undefined,
    category: category ?? undefined,
    sale: onlySale || undefined,
    sort,
  };
}

// The sorting is not a filter
export function hasShopFilters(filters: ShopFilters): boolean {
  return Boolean(filters.category || filters.person || filters.onlySale);
}

export function clearShopFilters({ sort }: ShopFilters): ShopFilters {
  return { ...NO_FILTERS, sort };
}

// "1 product", "30 products"
export function formatProductCount(count: number): string {
  return `${count} ${count === 1 ? "product" : "products"}`;
}

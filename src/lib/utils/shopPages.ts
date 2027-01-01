import { AccessoryCategory } from "@/lib/enums/accessories.enum";
import { ClothCategory } from "@/lib/enums/clothes.enum";
import type { CatalogType, Person } from "@/lib/types/catalog";
import type { Menu } from "@/lib/types/menu";

export type ShopPage = {
  path: string;
  name: string; // in the menu of the header
  title: string;
  description: string;
  photo: string; // in public/
  type: CatalogType;
  person?: Person; // the page is only for them
  hasPersonFilter?: boolean; // All, Men, Women
  menuParts: ("men" | "women" | "accessories")[]; // its parts of the menu data
};

// Every page with a product list. The routes, the header and the pages use it
export const SHOP_PAGES = {
  clothes: {
    path: "/clothes",
    name: "Clothes",
    title: "All Clothes",
    description:
      "Made for heavy training and everyday life. Soft, stretchy clothes that feel good in the gym and look good outside it.",
    photo: "/clothes.webp",
    type: "clothes",
    menuParts: ["men", "women"],
  },
  men: {
    path: "/men",
    name: "Men",
    title: "Men",
    description:
      "Training clothes for men. Made for heavy sets and easy days.",
    photo: "/clothes.webp",
    type: "clothes",
    person: "men",
    menuParts: ["men"],
  },
  women: {
    path: "/women",
    name: "Women",
    title: "Women",
    description:
      "Training clothes for women. Soft, stretchy and made to move with you.",
    photo: "/women.webp",
    type: "clothes",
    person: "women",
    menuParts: ["women"],
  },
  accessories: {
    path: "/accessories",
    name: "Accessories",
    title: "All Accessories",
    description:
      "Everything around your training. Bags, socks, bottles and shakers that are easy to pack and made to last.",
    photo: "/accessory.webp",
    type: "accessories",
    hasPersonFilter: true,
    menuParts: ["accessories"],
  },
} satisfies Record<string, ShopPage>;

const CATEGORIES: Record<CatalogType, string[]> = {
  clothes: Object.values(ClothCategory),
  accessories: Object.values(AccessoryCategory),
};

// Every category the page could have, in the order the store lists them
export function getAllCategories(page: ShopPage): string[] {
  return CATEGORIES[page.type];
}

// Only the categories with products on this page
export function getMenuCategories(page: ShopPage, menu: Menu): string[] {
  const found = page.menuParts.flatMap((part) => menu[part].categories);
  return getAllCategories(page).filter((category) => found.includes(category));
}

export function hasMenuSale(page: ShopPage, menu: Menu): boolean {
  return page.menuParts.some((part) => menu[part].hasSale);
}

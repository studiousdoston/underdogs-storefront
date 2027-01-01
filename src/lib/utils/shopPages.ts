import { AccessoryCategory } from "@/lib/enums/accessories.enum";
import { ClothCategory } from "@/lib/enums/clothes.enum";
import type { CatalogType, Person } from "@/lib/types/catalog";
import type { Menu } from "@/lib/types/menu";

export type PagePhoto = {
  src: string; // in public/
  position?: string; // which part stays visible (object-position); none = center
};

export type ShopPage = {
  path: string;
  name: string; // in the menu of the header
  title: string;
  description: string;
  photos: PagePhoto[]; // beside each other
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
      "Made for heavy training and everyday life. Soft, stretchy clothes that move with you in the gym and still look good outside it. Find your size, pick your color and get to work.",
    photos: [
      { src: "/shop-men.webp", position: "top" },
      { src: "/shop-women.webp", position: "top" },
    ],
    type: "clothes",
    menuParts: ["men", "women"],
  },
  men: {
    path: "/men",
    name: "Men",
    title: "Men",
    description:
      "Training clothes for men who show up, also on the days nobody is watching. Shirts, joggers and hoodies for heavy sets, long runs and the quiet day after. Start where you are and wear something that keeps up.",
    photos: [{ src: "/clothes.webp", position: "center 15%" }],
    type: "clothes",
    person: "men",
    menuParts: ["men"],
  },
  women: {
    path: "/women",
    name: "Women",
    title: "Women",
    description:
      "Training clothes for women who don't wait to feel ready. Soft, stretchy pieces that stay in place when you lift, run and stretch. Made to move with you, from the first rep to the way home.",
    photos: [{ src: "/women.webp", position: "center 20%" }],
    type: "clothes",
    person: "women",
    menuParts: ["women"],
  },
  accessories: {
    path: "/accessories",
    name: "Accessories",
    title: "All Accessories",
    description:
      "Everything around your training. Bags, socks, bottles and shakers that are easy to pack and ready when you are. Small things, but you notice when they are missing.",
    photos: [{ src: "/accessory.webp" }],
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

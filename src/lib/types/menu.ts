// GET /product/menu
export type MenuProduct = {
  _id: string;
  name: string;
  photo: string;
};

// One part of the shop
export type MenuSection = {
  categories: string[]; // only those with products
  hasSale: boolean;
  product: MenuProduct | null; // the newest one with a photo
};

export type MenuCollab = {
  name: string;
  slug: string;
  photo: string | null;
};

export type Menu = {
  men: MenuSection;
  women: MenuSection;
  accessories: MenuSection;
  collabs: MenuCollab[];
};

// The words in the header that open a menu
export type MenuWord = "men" | "women" | "accessories" | "collabs";

// One link in a menu of the header
export type MenuLink = {
  name: string;
  url: string;
  isSale?: boolean; // in red
};

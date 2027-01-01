import { useAppSelector } from "@/hooks";
import { SHOP_PAGES, type ShopPage } from "@/lib/utils/shopPages";

const WORDS = ["men", "women", "accessories"] as const;

export type ShopWord = {
  word: (typeof WORDS)[number];
  page: ShopPage;
  isWaiting: boolean; // keep its place, but don't show it yet
};

// Men, Women and Accessories, for everything that links to them or lets the
// customer choose. Women only with products for women; if the menu data could
// not be loaded, all three
export function useShopWords(): ShopWord[] {
  const { menu, isAnswered } = useAppSelector((state) => state.menu);
  const hasWomen = !menu || menu.women.categories.length > 0;

  return WORDS.filter((word) => word !== "women" || hasWomen).map((word) => ({
    word,
    page: SHOP_PAGES[word],
    isWaiting: word === "women" && !isAnswered,
  }));
}

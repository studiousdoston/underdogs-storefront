import type { Menu } from "@/lib/types/menu";
import { getCategoryLinks, getFeaturedLinks } from "@/lib/utils/shopMenu";
import type { ShopPage } from "@/lib/utils/shopPages";
import { MenuLinks } from "./MenuLinks";
import { MenuProductCard } from "./MenuProductCard";

type ShopMenuProps = {
  page: ShopPage;
  menu: Menu;
};

// The menu of Men, Women or Accessories
export function ShopMenu({ page, menu }: ShopMenuProps) {
  const product = page.menuParts
    .map((part) => menu[part].product)
    .find((found) => found !== null);

  return (
    <>
      <MenuLinks label="Categories" links={getCategoryLinks(page, menu)} />
      <MenuLinks
        label="Featured"
        isLabelShown
        links={getFeaturedLinks(page, menu)}
      />
      {product && <MenuProductCard product={product} />}
    </>
  );
}

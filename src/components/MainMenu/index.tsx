import { useAppSelector } from "@/hooks";
import { SHOP_PAGES } from "@/lib/utils/shopPages";
import { CollabMenu } from "./CollabMenu";
import { MenuItem } from "./MenuItem";
import { ShopMenu } from "./ShopMenu";
import type { MenuOpening } from "./useMenuOpening";
import styles from "./MainMenu.module.css";

type MainMenuProps = {
  opening: MenuOpening;
};

const SHOP_WORDS = ["men", "women", "accessories"] as const;

// The words in the header, each with a menu. Women only with products for
// women, Collabs only with collabs. Without the menu data (still loading or
// failed) the words are only links
export function MainMenu({ opening }: MainMenuProps) {
  const { menu, isAnswered } = useAppSelector((state) => state.menu);
  const hasWomen = !menu || menu.women.categories.length > 0;
  const words = SHOP_WORDS.filter((word) => word !== "women" || hasWomen);

  return (
    <nav className={styles.nav} aria-label="Shop">
      <ul className={styles.words}>
        {words.map((word) => (
          <MenuItem
            key={word}
            word={word}
            name={SHOP_PAGES[word].name}
            path={SHOP_PAGES[word].path}
            opening={opening}
            isWaiting={word === "women" && !isAnswered}
          >
            {menu && <ShopMenu page={SHOP_PAGES[word]} menu={menu} />}
          </MenuItem>
        ))}
        {menu && menu.collabs.length > 0 && (
          <MenuItem word="collabs" name="Collabs" opening={opening}>
            <CollabMenu collabs={menu.collabs} />
          </MenuItem>
        )}
      </ul>
    </nav>
  );
}

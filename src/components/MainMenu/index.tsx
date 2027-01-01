import { useAppSelector } from "@/hooks";
import { useShopWords } from "@/features/menu/useShopWords";
import { CollabMenu } from "./CollabMenu";
import { MenuItem } from "./MenuItem";
import { ShopMenu } from "./ShopMenu";
import type { MenuOpening } from "./useMenuOpening";
import styles from "./MainMenu.module.css";

type MainMenuProps = {
  opening: MenuOpening;
};

// The words in the header, each with a menu. Collabs only with collabs. Without the menu data (still loading or
// failed) the words are only links
export function MainMenu({ opening }: MainMenuProps) {
  const menu = useAppSelector((state) => state.menu.menu);
  const words = useShopWords();

  return (
    <nav className={styles.nav} aria-label="Shop">
      <ul className={styles.words}>
        {words.map(({ word, page, isWaiting }) => (
          <MenuItem
            key={word}
            word={word}
            name={page.name}
            path={page.path}
            opening={opening}
            isWaiting={isWaiting}
          >
            {menu && <ShopMenu page={page} menu={menu} />}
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

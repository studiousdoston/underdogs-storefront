import type { ReactNode } from "react";
import type { MenuWord } from "@/lib/types/menu";
import { MenuPanel } from "./MenuPanel";
import { MenuWordButton } from "./MenuWordButton";
import { MenuWordLink } from "./MenuWordLink";
import type { MenuOpening } from "./useMenuOpening";
import styles from "./MainMenu.module.css";

type MenuItemProps = {
  word: MenuWord;
  name: string;
  path?: string; // without a page of its own the word only opens the menu
  opening: MenuOpening;
  isWaiting?: boolean; // keeps its place, but is not shown yet
  children: ReactNode; // the menu; null = only the word
};

// One word of the header with its menu right after it, so Tab goes from the
// word into the menu. useMenuOpening finds the word by data-menu-word
export function MenuItem(props: MenuItemProps) {
  const { word, name, path, opening, isWaiting, children } = props;
  const { openMenu } = opening;
  const hasMenu = Boolean(children);
  const isOpen = hasMenu && openMenu?.word === word;
  const button = {
    isOpen,
    panelId: `menu-${word}`,
    onClick: () => opening.clickButton(word),
  };

  return (
    <li
      className={`${styles.item} ${isOpen ? styles.open : ""} ${isWaiting ? styles.waiting : ""}`}
      data-menu-word={hasMenu ? word : undefined}
    >
      {path ? (
        <MenuWordLink
          name={name}
          path={path}
          button={hasMenu ? button : null}
          onClick={(event) => hasMenu && opening.clickLink(word, event)}
        />
      ) : (
        <MenuWordButton name={name} {...button} />
      )}
      {isOpen && (
        <MenuPanel
          id={button.panelId}
          isAnimated={!openMenu.isChange}
          onFollowLink={opening.close}
        >
          {children}
        </MenuPanel>
      )}
    </li>
  );
}

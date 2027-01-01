import { ChevronDown } from "lucide-react";
import "@/css/globals.css";
import styles from "./MainMenu.module.css";

export type MenuButtonProps = {
  isOpen: boolean;
  panelId: string;
  onClick: () => void;
};

type MenuWordButtonProps = MenuButtonProps & {
  name: string;
  isArrowOnly?: boolean; // the word itself is a link beside the button
};

// Opens a menu. The arrow shows that there is one, and turns while it is open
export function MenuWordButton(props: MenuWordButtonProps) {
  const { name, isArrowOnly, isOpen, panelId, onClick } = props;
  const wordClass = `${styles.word} lineUnder ${isOpen ? "lineShown" : ""}`;

  return (
    <button
      type="button"
      className={isArrowOnly ? styles.arrowButton : wordClass}
      aria-label={isArrowOnly ? `${name} menu` : undefined}
      aria-expanded={isOpen}
      aria-controls={isOpen ? panelId : undefined}
      onClick={onClick}
    >
      {!isArrowOnly && name}
      <ChevronDown size={14} className={styles.arrow} aria-hidden="true" />
    </button>
  );
}

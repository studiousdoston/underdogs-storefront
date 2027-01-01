import type { MouseEvent } from "react";
import { Link } from "react-router-dom";
import { MenuWordButton, type MenuButtonProps } from "./MenuWordButton";
import "@/css/globals.css";
import styles from "./MainMenu.module.css";

type MenuWordLinkProps = {
  name: string;
  path: string;
  button: MenuButtonProps | null; // null = there is no menu
  onClick: (event: MouseEvent) => void;
};

// A word that opens its page, with an arrow button for its menu
export function MenuWordLink(props: MenuWordLinkProps) {
  const { name, path, button, onClick } = props;
  const line = button?.isOpen ? "lineUnder lineShown" : "lineUnder";

  return (
    <>
      <Link
        to={path}
        className={`${styles.word} ${line}`}
        onClick={onClick}
      >
        {name}
      </Link>
      {button && <MenuWordButton name={name} isArrowOnly {...button} />}
    </>
  );
}

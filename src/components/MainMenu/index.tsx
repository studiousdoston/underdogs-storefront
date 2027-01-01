import { Link } from "react-router-dom";
import { useAppSelector } from "@/hooks";
import { SHOP_PAGES } from "@/lib/utils/shopPages";
import styles from "./MainMenu.module.css";

type MainMenuProps = {
  linkClassName: string; // the look that differs: dark text, the line on Home
};

// Men, Women, Accessories in both headers. Women only with products for women;
// if the menu data could not be loaded, all three show
export function MainMenu({ linkClassName }: MainMenuProps) {
  const { menu, isAnswered } = useAppSelector((state) => state.menu);
  const showWomen = !menu || menu.women.categories.length > 0;
  const className = `${styles.link} ${linkClassName}`;
  const { men, women, accessories } = SHOP_PAGES;

  return (
    <nav className={styles.nav} aria-label="Shop">
      <Link to={men.path} className={className}>
        {men.name}
      </Link>
      {showWomen && (
        <Link
          to={women.path}
          className={`${className} ${isAnswered ? "" : styles.waiting}`}
        >
          {women.name}
        </Link>
      )}
      <Link to={accessories.path} className={className}>
        {accessories.name}
      </Link>
    </nav>
  );
}

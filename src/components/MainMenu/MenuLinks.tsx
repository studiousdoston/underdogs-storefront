import { Link } from "react-router-dom";
import Typography from "@mui/joy/Typography";
import type { MenuLink } from "@/lib/types/menu";
import styles from "./MenuPanel.module.css";

type MenuLinksProps = {
  label: string;
  isLabelShown?: boolean; // else only for screen readers
  links: MenuLink[];
  onPointAt?: (index: number) => void; // mouse or keyboard focus
};

// One column of links in a menu
export function MenuLinks(props: MenuLinksProps) {
  const { label, isLabelShown, links, onPointAt } = props;

  return (
    <div>
      {isLabelShown && (
        <Typography level="title-md" aria-hidden="true" sx={{ mb: 1.5 }}>
          {label}
        </Typography>
      )}
      <ul className={styles.links} aria-label={label}>
        {links.map(({ name, url, isSale }, index) => (
          <li key={name}>
            <Link
              to={url}
              className={`${styles.link} ${isSale ? styles.sale : ""}`}
              onPointerEnter={() => onPointAt?.(index)}
              onFocus={() => onPointAt?.(index)}
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

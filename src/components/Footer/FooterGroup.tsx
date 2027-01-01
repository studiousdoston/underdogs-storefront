import { Link } from "react-router-dom";
import Typography from "@mui/joy/Typography";
import { TO_TOP } from "@/lib/useOpenedPage";
import type { FooterGroupData } from "@/lib/utils/footerLinks";
import styles from "./Footer.module.css";

type FooterGroupProps = {
  group: FooterGroupData;
};

export function FooterGroup({ group }: FooterGroupProps) {
  return (
    <div>
      <Typography level="title-sm" component="h2" textColor="inherit">
        {group.name}
      </Typography>
      <ul className={styles.links}>
        {group.links.map(({ name, url, isWaiting }) => (
          <li key={url} className={isWaiting ? styles.waiting : undefined}>
            <Link
              to={url}
              state={TO_TOP}
              className={`${styles.link} lineUnder`}
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

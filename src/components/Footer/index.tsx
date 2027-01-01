import Typography from "@mui/joy/Typography";
import { useShopWords } from "@/features/menu/useShopWords";
import { useAppSelector } from "@/hooks";
import { getFooterGroups } from "@/lib/utils/footerLinks";
import { FooterGroup } from "./FooterGroup";
import "@/css/globals.css";
import styles from "./Footer.module.css";

// As wide as the window; on a short page at its bottom (.layout in App.css)
export function Footer() {
  const words = useShopWords();
  const hasCollabs = useAppSelector(
    (state) => (state.menu.menu?.collabs.length ?? 0) > 0,
  );

  return (
    <footer className={`fullBleed ${styles.footer}`}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div>
            <Typography level="h3" component="p" textColor="inherit">
              Underdogs
            </Typography>
            <p className={styles.text}>
              Gym wear for people who start at the bottom.
            </p>
          </div>
          <nav className={styles.groups} aria-label="Footer">
            {getFooterGroups(words, hasCollabs).map((group) => (
              <FooterGroup key={group.name} group={group} />
            ))}
          </nav>
        </div>
        <p className={styles.text}>Portfolio project, no real orders.</p>
      </div>
    </footer>
  );
}

import { Link, NavLink } from "react-router-dom";
import type { NewsPage } from "@/lib/types/news";
import { MY_MESSAGES_URL } from "@/lib/utils/contactUrl";
import { MenuEntryName } from "./MenuEntryName";
import styles from "./MyPageMenu.module.css";

type MenuEntry = {
  to: string;
  name: string;
  news?: NewsPage; // shows the red dot
};

// One entry per section; its route is a child of /my-page in App.tsx
const SECTIONS: MenuEntry[] = [
  { to: "/my-page", name: "Profile" },
  { to: "/my-page/addresses", name: "Addresses" },
  { to: "/my-page/reviews", name: "My reviews", news: "reviews" },
  { to: MY_MESSAGES_URL, name: "My messages", news: "messages" },
  { to: "/my-page/security", name: "Security" },
];

const OTHER_PAGES: MenuEntry[] = [
  { to: "/orders", name: "My orders", news: "orders" },
  { to: "/likes", name: "My likes" },
];

export function MyPageMenu() {
  return (
    <nav className={styles.menu} aria-label="My Page">
      {/* end: /my-page is not active on /my-page/...; NavLink sets aria-current */}
      {SECTIONS.map(({ to, name, news }) => (
        <NavLink key={to} to={to} end className={styles.link}>
          <MenuEntryName name={name} news={news} />
        </NavLink>
      ))}

      <hr className={styles.line} />

      {OTHER_PAGES.map(({ to, name, news }) => (
        <Link key={to} to={to} className={styles.link}>
          <MenuEntryName name={name} news={news} />
        </Link>
      ))}
    </nav>
  );
}

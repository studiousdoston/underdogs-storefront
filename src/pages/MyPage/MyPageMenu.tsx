import { Link, NavLink } from "react-router-dom";
import styles from "./MyPageMenu.module.css";

// One entry per section; its route is a child of /my-page in App.tsx
const SECTIONS = [
  { to: "/my-page", name: "Profile" },
  { to: "/my-page/addresses", name: "Addresses" },
  { to: "/my-page/reviews", name: "My reviews" },
  { to: "/my-page/security", name: "Security" },
];

const OTHER_PAGES = [
  { to: "/orders", name: "My orders" },
  { to: "/likes", name: "My likes" },
];

export function MyPageMenu() {
  return (
    <nav className={styles.menu} aria-label="My Page">
      {/* end: /my-page is not active on /my-page/...; NavLink sets aria-current */}
      {SECTIONS.map(({ to, name }) => (
        <NavLink key={to} to={to} end className={styles.link}>
          {name}
        </NavLink>
      ))}

      <hr className={styles.line} />

      {OTHER_PAGES.map(({ to, name }) => (
        <Link key={to} to={to} className={styles.link}>
          {name}
        </Link>
      ))}
    </nav>
  );
}

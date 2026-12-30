import { Link } from "react-router-dom";
import { Search, ShoppingCart, User, Heart } from "lucide-react";
import Typography from "@mui/joy/Typography";
import IconButton from "@mui/joy/IconButton";

import { useAuthModal } from "../../context/AuthModalContext";
import { useSearchModal } from "../../context/SearchModalContext";
import { useCartModal } from "../../context/CartModalContext";
import { Badge } from "@mui/joy";
import { useAppSelector } from "@/hooks";

import styles from "./Navbar.module.css";
import "../../css/globals.css";

export function Navbar() {
  const { open } = useAuthModal();
  const { openSearch } = useSearchModal();
  const { openCart } = useCartModal();
  const { items } = useAppSelector((state) => state.cart);

  const cartCount = items.reduce((sum, i) => sum + i.itemQuantity, 0);

  return (
    <header className={`fullBleed ${styles.header}`}>
      <div className={styles.inner}>
        <nav className={styles.nav}>
          <Link to="/clothes" className={styles.link}>
            Clothes
          </Link>
          <Link to="/accessories" className={styles.link}>
            Accessories
          </Link>
        </nav>

        <Link to="/" className={styles.logo}>
          <Typography level="h4">Underdogs</Typography>
        </Link>

        <div className={styles.icons}>
          {/* In StoreHeader the 22px search icon has no 32px button around it;
              the margin takes that difference away, so the icon doesn't jump */}
          <IconButton
            variant="plain"
            size="sm"
            className={styles.icon}
            sx={{ mx: "-5px" }}
          >
            <Search size={22} onClick={openSearch} />
          </IconButton>

          <IconButton
            component={Link}
            to="/likes"
            variant="plain"
            size="sm"
            className={styles.icon}
            aria-label="My likes"
          >
            <Heart size={22} />
          </IconButton>

          <IconButton
            variant="plain"
            size="sm"
            className={styles.icon}
            onClick={open}
          >
            <User size={22} />
          </IconButton>

          <Badge
            badgeContent={cartCount}
            size="sm"
            invisible={cartCount === 0}
            sx={{ "--Badge-ringColor": "transparent" }}
          >
            <IconButton
              variant="plain"
              size="sm"
              className={styles.icon}
              onClick={openCart}
            >
              <ShoppingCart size={22} />
            </IconButton>
          </Badge>
        </div>
      </div>
    </header>
  );
}

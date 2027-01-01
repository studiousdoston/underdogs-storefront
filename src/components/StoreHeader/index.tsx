import { Link } from "react-router-dom";
import { Search, ShoppingCart, Heart } from "lucide-react";
import Typography from "@mui/joy/Typography";
import IconButton from "@mui/joy/IconButton";
import Badge from "@mui/joy/Badge";
import { AccountButton } from "@/components/AccountButton";
import { MainMenu } from "@/components/MainMenu";
import { useMenuOpening } from "@/components/MainMenu/useMenuOpening";
import { useSearchModal } from "@/context/SearchModalContext";
import { useCartModal } from "@/context/CartModalContext";
import { useAppSelector } from "@/hooks";

import styles from "./StoreHeader.module.css";

type StoreHeaderProps = {
  isSeeThrough?: boolean; // over the photo of the home page
};

// The header of every page, always at the very top of it
export function StoreHeader({ isSeeThrough = false }: StoreHeaderProps) {
  const { openSearch } = useSearchModal();
  const { openCart } = useCartModal();
  const { items } = useAppSelector((state) => state.cart);
  const opening = useMenuOpening();

  const cartCount = items.reduce((sum, i) => sum + i.itemQuantity, 0);
  const look = isSeeThrough ? styles.seeThrough : styles.white;

  return (
    <header
      className={`${styles.header} ${look} ${opening.openMenu ? styles.menuOpen : ""}`}
    >
      <div className={styles.inner}>
        <MainMenu opening={opening} />

        <Link to="/" className={styles.logo}>
          <Typography level="h4">Underdogs</Typography>
        </Link>

        <div className={styles.right}>
          {/* The margin takes the button's extra space away: the icon stands at
              the same distance as a plain one */}
          <IconButton
            variant="plain"
            size="sm"
            sx={{ mx: "-5px" }}
            aria-label="Search"
            onClick={openSearch}
          >
            <Search size={22} />
          </IconButton>

          <IconButton
            component={Link}
            to="/likes"
            variant="plain"
            size="sm"
            aria-label="My likes"
          >
            <Heart size={22} />
          </IconButton>

          <AccountButton />

          <Badge
            badgeContent={cartCount}
            size="sm"
            invisible={cartCount === 0}
            sx={isSeeThrough ? { "--Badge-ringColor": "transparent" } : undefined}
          >
            <IconButton variant="plain" size="sm" onClick={openCart}>
              <ShoppingCart size={22} />
            </IconButton>
          </Badge>
        </div>
      </div>
    </header>
  );
}

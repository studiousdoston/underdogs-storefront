import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { ProductColor } from "@/lib/enums/product.enum";
import { getProductUrl } from "@/lib/utils/productUrl";
import styles from "./ProductLink.module.css";

type ProductLinkProps = {
  productId: string;
  color?: ProductColor; // missing on old order and cart items
  className?: string;
  onClick?: () => void;
  children: ReactNode;
};

// Around the photo or the name of an ordered product or a cart item
export function ProductLink({
  productId,
  color,
  className = "",
  onClick,
  children,
}: ProductLinkProps) {
  return (
    <Link
      to={getProductUrl(productId, color)}
      className={`${styles.link} ${className}`}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}

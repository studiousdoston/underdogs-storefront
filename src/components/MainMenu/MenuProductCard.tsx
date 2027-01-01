import { Link } from "react-router-dom";
import { OptionalPhoto } from "@/components/OptionalPhoto";
import type { MenuProduct } from "@/lib/types/menu";
import { resolveImageUrl } from "@/lib/types/product";
import { getProductUrl } from "@/lib/utils/productUrl";
import styles from "./MenuPanel.module.css";

type MenuProductCardProps = {
  product: MenuProduct;
};

// The newest product of a menu; without its photo only the name
export function MenuProductCard({ product }: MenuProductCardProps) {
  const { _id, name, photo } = product;

  return (
    <Link to={getProductUrl(_id)} className={`${styles.link} ${styles.product}`}>
      {photo && (
        <OptionalPhoto src={resolveImageUrl(photo)} className={styles.photo} />
      )}
      <span>{name}</span>
    </Link>
  );
}

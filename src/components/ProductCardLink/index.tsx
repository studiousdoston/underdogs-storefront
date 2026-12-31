import { Link } from "react-router-dom";
import { ProductCard, type Product } from "@/components/ProductCard";
import { getProductUrl } from "@/lib/utils/productUrl";
import { LikeButton } from "@/components/LikeButton";
import styles from "./ProductCardLink.module.css";

type ProductCardLinkProps = {
  product: Product; // card shape; toCardProduct() builds it from a backend product
};

// The card links to the product page; the heart sits beside the link (a button
// may not be inside an <a>) and is placed over the photo's top right corner
export function ProductCardLink({ product }: ProductCardLinkProps) {
  const { id, ...card } = product;
  const productId = String(id);

  return (
    <div className={styles.wrapper}>
      <Link to={getProductUrl(productId)} className={styles.link}>
        <ProductCard {...card} />
      </Link>
      <div className={styles.like}>
        <LikeButton productId={productId} />
      </div>
    </div>
  );
}

import type { Product } from "@/lib/types/product";
import { toCardProduct } from "@/lib/utils/normalizeProducts";
import { ProductCardLink } from "@/components/ProductCardLink";
import { Typography } from "@mui/joy";

import styles from "./ProductGrid.module.css";
import { ProductCardSkeleton } from "../Loader";

type ProductGridProps = {
  products: Product[];
  loading?: boolean;
  emptyText?: string;
};

export function ProductGrid({
  products,
  loading,
  emptyText = "No products available.",
}: ProductGridProps) {
  if (loading)
    return (
      <div className={styles.grid}>
        {Array.from({ length: 8 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );

  if (products.length === 0)
    return (
      <div className={styles.empty}>
        <Typography level="body-lg">{emptyText}</Typography>
      </div>
    );

  return (
    <div className={styles.grid}>
      {products.map((item) => (
        <ProductCardLink key={item._id} product={toCardProduct(item)} />
      ))}
    </div>
  );
}

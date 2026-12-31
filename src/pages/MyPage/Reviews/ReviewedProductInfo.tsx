import type { ReactNode } from "react";
import Typography from "@mui/joy/Typography";
import { ProductLink } from "@/components/ProductLink";
import type { ProductColor } from "@/lib/enums/product.enum";
import { resolveImageUrl } from "@/lib/types/product";
import type { ReviewedProduct } from "@/lib/types/review";
import { formatColorAndSize } from "@/lib/utils/color";
import { GONE_PRODUCT_NAME } from "@/lib/utils/myReviews";
import styles from "./ReviewedProductInfo.module.css";

type ReviewedProductInfoProps = {
  product: ReviewedProduct | null; // null: the store no longer has it
  color?: ProductColor;
  size: string;
  note?: ReactNode; // a line under color and size
  children?: ReactNode; // on the right, or below on phones
};

// Photo, name, color and size of a product; links as long as it exists
export function ReviewedProductInfo({
  product,
  color,
  size,
  note,
  children,
}: ReviewedProductInfoProps) {
  const name = product?.name ?? GONE_PRODUCT_NAME;
  const photo = (
    <img
      src={resolveImageUrl(product?.image ?? undefined)}
      alt={name}
      className={styles.photo}
    />
  );

  return (
    <div className={styles.product}>
      {product ? (
        <ProductLink productId={product._id} color={color}>
          {photo}
        </ProductLink>
      ) : (
        photo
      )}
      <div className={styles.info}>
        <Typography level="title-md">
          {product ? (
            <ProductLink productId={product._id} color={color}>
              {name}
            </ProductLink>
          ) : (
            name
          )}
        </Typography>
        <Typography level="body-sm">
          {formatColorAndSize(color, size)}
        </Typography>
        {note}
      </div>
      {children}
    </div>
  );
}

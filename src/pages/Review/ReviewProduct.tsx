import Typography from "@mui/joy/Typography";
import { resolveImageUrl } from "@/lib/types/product";
import type { ReviewSubject } from "@/lib/types/review";
import { formatColorAndSize } from "@/lib/utils/color";
import styles from "./ReviewProduct.module.css";

type ReviewProductProps = {
  product: ReviewSubject["product"];
};

// Not a link: one wrong tap would leave the form
export function ReviewProduct({ product }: ReviewProductProps) {
  return (
    <div className={styles.product}>
      <img
        src={resolveImageUrl(product.image)}
        alt={product.name}
        className={styles.photo}
      />
      <div className={styles.info}>
        <Typography level="title-md">{product.name}</Typography>
        <Typography level="body-sm">
          {formatColorAndSize(product.color, product.size)}
        </Typography>
      </div>
    </div>
  );
}

import type { Ref } from "react";
import Typography from "@mui/joy/Typography";
import { ReviewsContent } from "./ReviewsContent";
import styles from "./ProductReviews.module.css";

const TITLE_ID = "product-reviews-title";

type ProductReviewsProps = {
  productId: string;
  ref: Ref<HTMLElement>; // the rating at the top of the page scrolls here
};

//* The section "Reviews": numbers on the left, the reviews on the right
export function ProductReviews({ productId, ref }: ProductReviewsProps) {
  return (
    <section
      ref={ref}
      tabIndex={-1}
      aria-labelledby={TITLE_ID}
      className={styles.section}
    >
      <Typography id={TITLE_ID} level="h2" sx={{ mb: 3 }}>
        Reviews
      </Typography>
      <ReviewsContent productId={productId} />
    </section>
  );
}

import Typography from "@mui/joy/Typography";
import type { MyReviews } from "@/lib/types/review";
import { MyPageSection } from "../MyPageSection";
import { ProductsToReview } from "./ProductsToReview";
import { WrittenReviews } from "./WrittenReviews";
import styles from "./Reviews.module.css";

type ReviewBoxesProps = {
  mine: MyReviews; // at least one review or product
};

// First what can still be reviewed, then the reviews
export function ReviewBoxes({ mine: { reviews, toReview } }: ReviewBoxesProps) {
  return (
    <div className={styles.boxes}>
      {toReview.length > 0 && <ProductsToReview items={toReview} />}

      <MyPageSection title="My reviews">
        {reviews.length === 0 ? (
          <Typography level="body-md">
            You haven't written a review yet.
          </Typography>
        ) : (
          <WrittenReviews reviews={reviews} />
        )}
      </MyPageSection>
    </div>
  );
}

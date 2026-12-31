import Typography from "@mui/joy/Typography";
import type { MyReviews } from "@/lib/types/review";
import { MyPageSection } from "../MyPageSection";
import { ReviewRow } from "./ReviewRow";
import { ToReviewRow } from "./ToReviewRow";
import styles from "./Reviews.module.css";

type ReviewBoxesProps = {
  mine: MyReviews; // at least one review or product
};

// First what can still be reviewed, then the reviews
export function ReviewBoxes({ mine: { reviews, toReview } }: ReviewBoxesProps) {
  return (
    <div className={styles.boxes}>
      {toReview.length > 0 && (
        <MyPageSection title="Products to review">
          <ul className={styles.list}>
            {toReview.map((item) => (
              <ToReviewRow key={item.orderItemId} item={item} />
            ))}
          </ul>
        </MyPageSection>
      )}

      <MyPageSection title="My reviews">
        {reviews.length === 0 ? (
          <Typography level="body-md">
            You haven't written a review yet.
          </Typography>
        ) : (
          <ul className={styles.list}>
            {reviews.map((review) => (
              <ReviewRow key={review._id} review={review} />
            ))}
          </ul>
        )}
      </MyPageSection>
    </div>
  );
}

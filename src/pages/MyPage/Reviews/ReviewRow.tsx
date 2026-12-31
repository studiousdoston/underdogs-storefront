import Chip from "@mui/joy/Chip";
import Typography from "@mui/joy/Typography";
import { Stars } from "@/components/Stars";
import { resolveImageUrl } from "@/lib/types/product";
import type { MyReview } from "@/lib/types/review";
import { formatDate } from "@/lib/utils/date";
import { ReviewActions } from "./ReviewActions";
import { ReviewedProductInfo } from "./ReviewedProductInfo";
import { StoreReply } from "./StoreReply";
import listStyles from "./Reviews.module.css";
import styles from "./ReviewRow.module.css";

type ReviewRowProps = {
  review: MyReview;
};

// One review as the customer wrote it, the store's reply and the buttons
export function ReviewRow({ review }: ReviewRowProps) {
  return (
    <li className={`${listStyles.row} ${styles.review}`}>
      <ReviewedProductInfo
        product={review.product}
        color={review.reviewColor}
        size={review.reviewSize}
      />

      <div className={styles.meta}>
        <Stars rating={review.reviewRating} />
        <Typography level="body-sm">{formatDate(review.createdAt)}</Typography>
        {review.isHidden && (
          <Chip size="sm" variant="soft" color="warning">
            Hidden by the store
          </Chip>
        )}
      </div>

      {review.reviewText && (
        <Typography level="body-md" className={styles.text}>
          {review.reviewText}
        </Typography>
      )}

      {review.reviewPhotos.length > 0 && (
        <div className={styles.photos}>
          {review.reviewPhotos.map((photo, i) => (
            <img
              key={photo}
              src={resolveImageUrl(photo)}
              alt={`Photo ${i + 1} of your review`}
              className={styles.photo}
            />
          ))}
        </div>
      )}

      {review.reviewReply && <StoreReply reply={review.reviewReply} />}
      <ReviewActions review={review} />
    </li>
  );
}

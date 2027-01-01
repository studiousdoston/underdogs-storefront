import Chip from "@mui/joy/Chip";
import Typography from "@mui/joy/Typography";
import { ReviewBody } from "@/components/ReviewBody";
import { Stars } from "@/components/Stars";
import { StoreReply } from "@/components/StoreReply";
import type { MyReview } from "@/lib/types/review";
import { formatDate } from "@/lib/utils/date";
import { ReviewActions } from "./ReviewActions";
import { ReviewedProductInfo } from "./ReviewedProductInfo";
import listStyles from "../MyPageList.module.css";
import styles from "./ReviewRow.module.css";

type ReviewRowProps = {
  review: MyReview;
};

// One review as the customer wrote it, the store's reply and the buttons
export function ReviewRow({ review }: ReviewRowProps) {
  return (
    <li className={`${listStyles.row} ${listStyles.stacked}`}>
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

      <ReviewBody
        text={review.reviewText}
        photos={review.reviewPhotos}
        photosOf="your review"
      />

      {review.reviewReply && <StoreReply reply={review.reviewReply} />}
      <ReviewActions review={review} />
    </li>
  );
}

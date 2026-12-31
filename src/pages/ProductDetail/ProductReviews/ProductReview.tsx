import { useState } from "react";
import Typography from "@mui/joy/Typography";
import { ReviewBody } from "@/components/ReviewBody";
import { Stars } from "@/components/Stars";
import { StoreReply } from "@/components/StoreReply";
import type { PublicReview } from "@/lib/types/review";
import { formatColorAndSize } from "@/lib/utils/color";
import { formatDate } from "@/lib/utils/date";
import { formatBodySize } from "@/lib/utils/productReviews";
import { PhotoViewer } from "./PhotoViewer";
import styles from "./ProductReview.module.css";

type ProductReviewProps = {
  review: PublicReview;
};

export function ProductReview({ review }: ProductReviewProps) {
  const [openPhoto, setOpenPhoto] = useState<number | null>(null);
  const bodySize = formatBodySize(review.reviewHeight, review.reviewWeight);
  const photosOf = `the review by ${review.memberNick}`;

  return (
    <li className={styles.review}>
      <div>
        <Typography level="title-md" className={styles.name}>
          {review.memberNick}
        </Typography>
        <div className={styles.meta}>
          <Stars rating={review.reviewRating} />
          <Typography level="body-sm">
            {formatDate(review.createdAt)}
          </Typography>
        </div>
        <Typography level="body-sm">
          Bought: {formatColorAndSize(review.reviewColor, review.reviewSize)}
        </Typography>
        {bodySize && <Typography level="body-sm">{bodySize}</Typography>}
      </div>

      <ReviewBody
        text={review.reviewText}
        photos={review.reviewPhotos}
        photosOf={photosOf}
        onOpenPhoto={setOpenPhoto}
      />
      {review.reviewReply && <StoreReply reply={review.reviewReply} />}

      <PhotoViewer
        photos={review.reviewPhotos}
        photosOf={photosOf}
        index={openPhoto}
        onChange={setOpenPhoto}
      />
    </li>
  );
}

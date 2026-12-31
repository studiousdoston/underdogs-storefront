import { Star } from "lucide-react";
import Typography from "@mui/joy/Typography";
import { formatAverage, formatReviewCount } from "@/lib/utils/productReviews";
import styles from "./RatingLink.module.css";

type RatingLinkProps = {
  rating: number;
  count: number;
  onClick: () => void;
};

//* ★ 4.6 (12 reviews) under the price; a click goes down to the reviews
export function RatingLink({ rating, count, onClick }: RatingLinkProps) {
  if (count === 0) {
    return (
      <Typography level="body-sm" sx={{ mb: 3 }}>
        No reviews yet
      </Typography>
    );
  }

  return (
    <button type="button" className={styles.rating} onClick={onClick}>
      <Star size={16} strokeWidth={0} fill="currentColor" aria-hidden />
      {formatAverage(rating)}
      <span className={styles.count}>({formatReviewCount(count)})</span>
    </button>
  );
}

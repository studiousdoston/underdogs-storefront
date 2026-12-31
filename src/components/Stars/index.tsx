import { Star } from "lucide-react";
import { MAX_RATING, RATINGS } from "@/lib/utils/reviewRating";
import styles from "./Stars.module.css";

type StarsProps = {
  rating: number; // 0 to 5; an average like 4.3 fills a part of a star
  size?: number; // px of one star
};

// Only shows a rating; choosing one is StarPicker on the review page
export function Stars({ rating, size = 18 }: StarsProps) {
  const stars = RATINGS.map((n) => (
    <Star key={n} size={size} strokeWidth={0} fill="currentColor" />
  ));

  return (
    <span
      className={styles.stars}
      role="img"
      aria-label={`${rating} out of ${MAX_RATING} stars`}
    >
      <span className={styles.row}>{stars}</span>
      {/* The same stars in the rating color on top, cut off at the rating */}
      <span
        className={`${styles.row} ${styles.filled}`}
        style={{ width: `${(rating / MAX_RATING) * 100}%` }}
      >
        {stars}
      </span>
    </span>
  );
}

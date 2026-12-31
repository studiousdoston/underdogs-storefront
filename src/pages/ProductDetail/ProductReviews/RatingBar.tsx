import { Star } from "lucide-react";
import { formatReviewCount } from "@/lib/utils/productReviews";
import "@/css/globals.css";
import styles from "./RatingSummary.module.css";

type RatingBarProps = {
  rating: number;
  count: number;
  total: number; // all reviews, at least 1
};

// 5 ★ ▬▬▬▬ 12
export function RatingBar({ rating, count, total }: RatingBarProps) {
  const label = `${rating} ${rating === 1 ? "star" : "stars"}`;

  return (
    <li className={styles.row}>
      <span className="visuallyHidden">
        {label}: {formatReviewCount(count)}
      </span>
      <span className={styles.label} aria-hidden>
        {rating}
        <Star size={12} strokeWidth={0} fill="currentColor" />
      </span>
      <span className={styles.track} aria-hidden>
        <span
          className={styles.fill}
          style={{ width: `${(count / total) * 100}%` }}
        />
      </span>
      <span className={styles.count} aria-hidden>
        {count}
      </span>
    </li>
  );
}

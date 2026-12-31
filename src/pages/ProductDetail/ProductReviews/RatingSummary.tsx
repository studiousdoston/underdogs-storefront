import Typography from "@mui/joy/Typography";
import { Stars } from "@/components/Stars";
import type { ReviewSummary } from "@/lib/types/review";
import { formatAverage, formatReviewCount } from "@/lib/utils/productReviews";
import { RATINGS } from "@/lib/utils/reviewRating";
import { RatingBar } from "./RatingBar";
import styles from "./RatingSummary.module.css";

const BEST_FIRST = [...RATINGS].reverse();

type RatingSummaryProps = {
  summary: ReviewSummary; // of all reviews, also while the photo filter is on
};

export function RatingSummary({ summary }: RatingSummaryProps) {
  const { average, count, stars } = summary;

  return (
    <div>
      <div className={styles.average}>
        <span className={styles.number}>{formatAverage(average)}</span>
        <div>
          <Stars rating={average} />
          <Typography level="body-sm">{formatReviewCount(count)}</Typography>
        </div>
      </div>
      <ul className={styles.bars}>
        {BEST_FIRST.map((rating) => (
          <RatingBar
            key={rating}
            rating={rating}
            count={stars[rating]}
            total={count}
          />
        ))}
      </ul>
    </div>
  );
}

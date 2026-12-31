import Typography from "@mui/joy/Typography";
import { LoadError } from "@/components/LoadError";
import type { PublicReview } from "@/lib/types/review";
import { ProductReview } from "./ProductReview";
import styles from "./ProductReviews.module.css";

type ReviewListProps = {
  reviews: PublicReview[];
  loading: boolean;
  failed: boolean;
  onRetry: () => void;
};

export function ReviewList({
  reviews,
  loading,
  failed,
  onRetry,
}: ReviewListProps) {
  if (loading) {
    return (
      <Typography level="body-md" role="status">
        Loading...
      </Typography>
    );
  }
  if (failed) return <LoadError what="the reviews" onRetry={onRetry} />;
  // The product has reviews, so only the photo filter can be empty
  if (reviews.length === 0) {
    return (
      <Typography level="body-md" role="status">
        No reviews with photos yet.
      </Typography>
    );
  }

  return (
    <ul className={styles.list}>
      {reviews.map((review) => (
        <ProductReview key={review._id} review={review} />
      ))}
    </ul>
  );
}

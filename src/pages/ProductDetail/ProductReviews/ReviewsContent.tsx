import { useRef, useState } from "react";
import Button from "@mui/joy/Button";
import Typography from "@mui/joy/Typography";
import { LoadError } from "@/components/LoadError";
import { MessageWithLink } from "@/components/MessageWithLink";
import { Pagination } from "@/components/Pagination";
import { MY_REVIEWS_URL } from "@/lib/utils/reviewUrl";
import { scrollToAndFocus } from "@/lib/utils/scrollToAndFocus";
import { RatingSummary } from "./RatingSummary";
import { ReviewList } from "./ReviewList";
import { useProductReviews } from "./useProductReviews";
import styles from "./ProductReviews.module.css";

type ReviewsContentProps = {
  productId: string;
};

export function ReviewsContent({ productId }: ReviewsContentProps) {
  const {
    page,
    onlyWithPhotos,
    loading,
    failed,
    reviews,
    summary,
    totalPages,
    setPage,
    togglePhotos,
    retry,
  } = useProductReviews(productId);
  const listRef = useRef<HTMLDivElement>(null);
  const [oldHeight, setOldHeight] = useState(0);

  // While loading, the list keeps its height, so the page doesn't jump
  function keepHeight() {
    setOldHeight(listRef.current?.offsetHeight ?? 0);
  }

  function handleFilter() {
    keepHeight();
    togglePhotos();
  }

  function handlePage(newPage: number) {
    keepHeight();
    setPage(newPage);
    scrollToAndFocus(listRef.current);
  }

  // The button disappears, so the focus goes to the list
  function handleRetry() {
    retry();
    listRef.current?.focus({ preventScroll: true });
  }

  if (!summary) {
    return failed ? (
      <LoadError what="the reviews" onRetry={retry} />
    ) : (
      <Typography level="body-md">Loading...</Typography>
    );
  }
  if (summary.count === 0) {
    return (
      <MessageWithLink
        text="No reviews yet. Bought it? Be the first to review it."
        to={MY_REVIEWS_URL}
        linkText="My reviews"
      />
    );
  }

  return (
    <div className={styles.columns}>
      <RatingSummary summary={summary} />
      <div className={styles.main}>
        <Button
          size="sm"
          variant={onlyWithPhotos ? "solid" : "outlined"}
          aria-pressed={onlyWithPhotos}
          onClick={handleFilter}
        >
          With photos
        </Button>
        <div
          ref={listRef}
          tabIndex={-1}
          role="group"
          aria-label={`Reviews, page ${page}`}
          aria-busy={loading}
          className={styles.listArea}
          style={{ minHeight: loading ? oldHeight : undefined }}
        >
          <ReviewList
            reviews={reviews}
            loading={loading}
            failed={failed}
            onRetry={handleRetry}
          />
        </div>
        <Pagination page={page} totalPages={totalPages} onChange={handlePage} />
      </div>
    </div>
  );
}

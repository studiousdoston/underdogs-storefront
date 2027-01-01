import Button from "@mui/joy/Button";
import Typography from "@mui/joy/Typography";
import { ListArea } from "@/components/ListArea";
import { useListArea } from "@/components/ListArea/useListArea";
import { LoadError } from "@/components/LoadError";
import { MessageWithLink } from "@/components/MessageWithLink";
import { Pagination } from "@/components/Pagination";
import { MY_REVIEWS_URL } from "@/lib/utils/reviewUrl";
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
  const { listRef, minHeight, keepHeight, handlePage, handleRetry } =
    useListArea({ loading, setPage, retry });

  function handleFilter() {
    keepHeight();
    togglePhotos();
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
        <ListArea
          ref={listRef}
          minHeight={minHeight}
          label={`Reviews, page ${page}`}
          loading={loading}
          className={styles.listArea}
        >
          <ReviewList
            reviews={reviews}
            loading={loading}
            failed={failed}
            onRetry={handleRetry}
          />
        </ListArea>
        <Pagination page={page} totalPages={totalPages} onChange={handlePage} />
      </div>
    </div>
  );
}

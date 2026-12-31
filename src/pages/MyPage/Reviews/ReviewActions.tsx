import Button from "@mui/joy/Button";
import { ReviewLink } from "@/components/ReviewLink";
import { deleteReview } from "@/features/review/reviewSlice";
import { useAppDispatch, useAppSelector } from "@/hooks";
import { sweetConfirmDialog } from "@/lib/sweetAlert";
import type { MyReview } from "@/lib/types/review";
import { GONE_PRODUCT_NAME } from "@/lib/utils/myReviews";
import { getEditReviewUrl } from "@/lib/utils/reviewUrl";
import styles from "./ReviewActions.module.css";

type ReviewActionsProps = {
  review: MyReview;
};

// Change and Delete; the backend never deletes a hidden review
export function ReviewActions({ review }: ReviewActionsProps) {
  const dispatch = useAppDispatch();
  const deletingId = useAppSelector((state) => state.review.deletingId);
  const productName = review.product?.name ?? GONE_PRODUCT_NAME;

  async function handleDelete() {
    const confirmed = await sweetConfirmDialog(
      "Delete this review?",
      "Its stars, text and photos will be deleted.",
      "Yes, delete it",
    );
    if (confirmed) dispatch(deleteReview(review._id));
  }

  return (
    <div className={styles.actions}>
      <ReviewLink
        text="Change"
        to={getEditReviewUrl(review._id)}
        productName={productName}
      />
      {!review.isHidden && (
        <Button
          size="sm"
          variant="plain"
          color="danger"
          aria-label={`Delete: ${productName}`}
          loading={deletingId === review._id}
          disabled={deletingId !== null}
          onClick={handleDelete}
        >
          Delete
        </Button>
      )}
    </div>
  );
}

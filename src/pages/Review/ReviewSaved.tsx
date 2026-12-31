import { Link } from "react-router-dom";
import Button from "@mui/joy/Button";
import Typography from "@mui/joy/Typography";
import type { ReviewSubject } from "@/lib/types/review";
import { getProductUrl } from "@/lib/utils/productUrl";
import { MY_REVIEWS_URL } from "@/lib/utils/reviewUrl";
import styles from "./ReviewSaved.module.css";

type ReviewSavedProps = {
  subject: ReviewSubject;
};

function getSavedText({ review }: ReviewSubject): string {
  if (review?.isHidden) {
    return "Your changes are saved. This review is hidden by the store.";
  }
  if (review && !review.product) return "Your changes are saved.";
  return "Thank you! Your review is now on the product page.";
}

// The form is gone: focus and view go to the message, also for screen readers
function showMessage(message: HTMLElement | null) {
  if (!message) return;
  message.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

export function ReviewSaved({ subject }: ReviewSavedProps) {
  const { product, review } = subject;
  const isProductGone = review?.product === null;

  return (
    <div className={styles.saved}>
      <Typography
        ref={showMessage}
        level="title-lg"
        tabIndex={-1}
        className={styles.message}
      >
        {getSavedText(subject)}
      </Typography>
      <div className={styles.links}>
        {!isProductGone && (
          <Button
            component={Link}
            to={getProductUrl(product.productId, product.color)}
            size="lg"
          >
            Go to the product
          </Button>
        )}
        <Button
          component={Link}
          to={MY_REVIEWS_URL}
          size="lg"
          variant="outlined"
        >
          My reviews
        </Button>
      </div>
    </div>
  );
}

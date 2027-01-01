import { Link } from "react-router-dom";
import Button from "@mui/joy/Button";
import { FormDone } from "@/components/FormDone";
import type { ReviewSubject } from "@/lib/types/review";
import { getProductUrl } from "@/lib/utils/productUrl";
import { MY_REVIEWS_URL } from "@/lib/utils/reviewUrl";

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

export function ReviewSaved({ subject }: ReviewSavedProps) {
  const { product, review } = subject;
  const isProductGone = review?.product === null;

  return (
    <FormDone text={getSavedText(subject)}>
      {!isProductGone && (
        <Button
          component={Link}
          to={getProductUrl(product.productId, product.color)}
          size="lg"
        >
          Go to the product
        </Button>
      )}
      <Button component={Link} to={MY_REVIEWS_URL} size="lg" variant="outlined">
        My reviews
      </Button>
    </FormDone>
  );
}

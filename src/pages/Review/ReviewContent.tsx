import { useState } from "react";
import { Navigate } from "react-router-dom";
import Typography from "@mui/joy/Typography";
import { LoadError } from "@/components/LoadError";
import { MessageWithLink } from "@/components/MessageWithLink";
import { fetchMyReviews } from "@/features/review/reviewSlice";
import { useAppDispatch } from "@/hooks";
import { getEditReviewUrl, MY_REVIEWS_URL } from "@/lib/utils/reviewUrl";
import { ReviewForm } from "./ReviewForm";
import { ReviewSaved } from "./ReviewSaved";
import { useReviewSubject } from "./useReviewSubject";

type ReviewContentProps = {
  reviewId: string | null; // null: a new review of orderItemId
  orderItemId: string;
  orderId: string | null;
};

// Loads what the review is about, then the form, then the thank you
export function ReviewContent(props: ReviewContentProps) {
  const dispatch = useAppDispatch();
  const { result, retry } = useReviewSubject(props);
  const [saved, setSaved] = useState(false);

  // The buttons on the other pages read my reviews from Redux
  function handleSaved() {
    setSaved(true);
    dispatch(fetchMyReviews());
  }

  if (!result) return <Typography level="body-md">Loading...</Typography>;
  if (result.status === "failed") {
    return <LoadError what="this review" onRetry={retry} />;
  }
  if (result.status === "reviewed") {
    return <Navigate to={getEditReviewUrl(result.reviewId)} replace />;
  }
  if (result.status === "impossible") {
    return (
      <MessageWithLink
        text={result.message}
        to={MY_REVIEWS_URL}
        linkText="Go to my reviews"
      />
    );
  }
  return saved ? (
    <ReviewSaved subject={result.subject} />
  ) : (
    <ReviewForm subject={result.subject} onSaved={handleSaved} />
  );
}

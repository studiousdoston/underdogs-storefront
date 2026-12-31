import { useEffect, useState } from "react";
import {
  loadReviewSubject,
  type ReviewSubjectResult,
} from "@/features/review/loadReviewSubject";

type ReviewAddress = {
  reviewId: string | null; // null: a new review of orderItemId
  orderItemId: string;
  orderId: string | null;
};

// Loaded once: saving changes "my reviews", but this page then shows its thank
// you. null while loading
export function useReviewSubject({
  reviewId,
  orderItemId,
  orderId,
}: ReviewAddress) {
  const [attempt, setAttempt] = useState(0); // bumped by retry()
  const [result, setResult] = useState<ReviewSubjectResult | null>(null);

  useEffect(() => {
    let current = true;
    const source = reviewId ? { reviewId } : { orderItemId, orderId };
    loadReviewSubject(source).then((answer) => {
      if (current) setResult(answer);
    });
    return () => {
      current = false;
    };
  }, [reviewId, orderItemId, orderId, attempt]);

  function retry() {
    setResult(null);
    setAttempt((n) => n + 1);
  }

  return { result, retry };
}

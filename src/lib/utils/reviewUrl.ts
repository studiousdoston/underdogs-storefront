export const REVIEW_ORDER_PARAM = "order";
export const MY_REVIEWS_URL = "/my-page/reviews";

// orderId: needed for an item that isn't in "toReview" of my reviews, because
// that list has only the newest item of a product
export function getNewReviewUrl(orderItemId: string, orderId?: string): string {
  const url = `/reviews/new/${orderItemId}`;
  return orderId ? `${url}?${REVIEW_ORDER_PARAM}=${orderId}` : url;
}

export function getEditReviewUrl(reviewId: string): string {
  return `/reviews/${reviewId}/edit`;
}

import OrderService, { type OrderDto } from "@/services/OrderService";
import ReviewService from "@/services/ReviewService";
import type { MyReviews, ReviewSubject } from "@/lib/types/review";
import { isNotFoundError } from "@/lib/utils/apiError";
import {
  canReviewProduct,
  findReviewOfProduct,
  isDelivered,
  toSubjectOfOrderItem,
  toSubjectOfProduct,
  toSubjectOfReview,
} from "@/lib/utils/myReviews";

const reviewService = new ReviewService();
const orderService = new OrderService();

// What the address asks for
export type ReviewSource =
  | { reviewId: string }
  | { orderItemId: string; orderId: string | null };

export type ReviewSubjectResult =
  | { status: "ready"; subject: ReviewSubject }
  | { status: "reviewed"; reviewId: string } // change that review instead
  | { status: "impossible"; message: string }
  | { status: "failed" };

const NO_REVIEW = "We could not find this review.";
const NO_PRODUCT = "We could not find this product in your orders.";
const NOT_DELIVERED = "You can review this product after it is delivered."; // the backend's text
const PRODUCT_GONE = "This product can't be reviewed anymore.";

function impossible(message: string): ReviewSubjectResult {
  return { status: "impossible", message };
}

// Without an order id: the latest orders, as on My orders
async function loadOrders(orderId: string | null): Promise<OrderDto[]> {
  if (!orderId) return (await orderService.getMyOrders()).data;
  try {
    return [await orderService.getOrderById(orderId)];
  } catch (err) {
    if (isNotFoundError(err)) return [];
    throw err;
  }
}

function findInReviews(mine: MyReviews, reviewId: string): ReviewSubjectResult {
  const review = mine.reviews.find(({ _id }) => _id === reviewId);
  return review
    ? { status: "ready", subject: toSubjectOfReview(review) }
    : impossible(NO_REVIEW);
}

function findInOrders(
  mine: MyReviews,
  orders: OrderDto[],
  orderItemId: string,
): ReviewSubjectResult {
  const order = orders.find(({ items }) =>
    items.some(({ _id }) => _id === orderItemId),
  );
  const item = order?.items.find(({ _id }) => _id === orderItemId);
  if (!order || !item) return impossible(NO_PRODUCT);

  const review = findReviewOfProduct(mine, item.productId);
  if (review) return { status: "reviewed", reviewId: review._id };
  if (!isDelivered(order)) return impossible(NOT_DELIVERED);
  if (!canReviewProduct(mine, item.productId)) return impossible(PRODUCT_GONE);
  return { status: "ready", subject: toSubjectOfOrderItem(item) };
}

async function findSubject(source: ReviewSource): Promise<ReviewSubjectResult> {
  const mine = await reviewService.getMyReviews();
  if ("reviewId" in source) return findInReviews(mine, source.reviewId);

  const { orderItemId, orderId } = source;
  const listed = mine.toReview.find((item) => item.orderItemId === orderItemId);
  if (listed) return { status: "ready", subject: toSubjectOfProduct(listed) };
  return findInOrders(mine, await loadOrders(orderId), orderItemId);
}

// What the review page shows: a form, another address, a message or an error
export async function loadReviewSubject(
  source: ReviewSource,
): Promise<ReviewSubjectResult> {
  try {
    return await findSubject(source);
  } catch {
    return { status: "failed" };
  }
}

import type { OrderDto, OrderItemDto } from "@/services/OrderService";
import { OrderStatus } from "@/lib/enums/order.enum";
import type {
  MyReview,
  MyReviews,
  ProductToReview,
  ReviewSubject,
} from "@/lib/types/review";
import { getOrderUrl } from "@/lib/utils/orderUrl";
import { getNewReviewUrl } from "@/lib/utils/reviewUrl";

// Shown for a review whose product the store deleted completely
export const GONE_PRODUCT_NAME = "Product no longer available";

export function isDelivered(order: OrderDto): boolean {
  return order.orderStatus === OrderStatus.DELIVERED;
}

export function findReviewOfProduct(
  mine: MyReviews,
  productId: string,
): MyReview | undefined {
  return mine.reviews.find((review) => review.productId === productId);
}

// False: already reviewed, not delivered, or the store no longer has it
export function canReviewProduct(mine: MyReviews, productId: string): boolean {
  return mine.toReview.some(({ product }) => product._id === productId);
}

// The order's items to review, each product once, also in two colors
function getItemsToReview(order: OrderDto, mine: MyReviews): OrderItemDto[] {
  return order.items.filter(
    ({ productId }, index, items) =>
      canReviewProduct(mine, productId) &&
      items.findIndex((item) => item.productId === productId) === index,
  );
}

// Where "Write a review" of an order goes: one product: its form, more: the
// order. null: nothing to review
export function getOrderReviewUrl(
  order: OrderDto,
  mine: MyReviews,
): string | null {
  if (!isDelivered(order)) return null;
  const items = getItemsToReview(order, mine);
  if (items.length === 0) return null;
  return items.length === 1
    ? getNewReviewUrl(items[0]._id, order._id)
    : getOrderUrl(order._id);
}

//* REVIEW PAGE
export function toSubjectOfReview(review: MyReview): ReviewSubject {
  return {
    review,
    product: {
      productId: review.productId,
      name: review.product?.name ?? GONE_PRODUCT_NAME,
      image: review.product?.image ?? undefined,
      color: review.reviewColor,
      size: review.reviewSize,
    },
  };
}

export function toSubjectOfProduct(item: ProductToReview): ReviewSubject {
  return {
    orderItemId: item.orderItemId,
    product: {
      productId: item.product._id,
      name: item.product.name,
      image: item.product.image ?? undefined,
      color: item.itemColor,
      size: item.itemSize,
    },
  };
}

export function toSubjectOfOrderItem(item: OrderItemDto): ReviewSubject {
  return {
    orderItemId: item._id,
    product: {
      productId: item.productId,
      name: item.itemName,
      image: item.itemImage,
      color: item.itemColor,
      size: item.itemSize,
    },
  };
}

import { ReviewLink } from "@/components/ReviewLink";
import { useAppSelector } from "@/hooks";
import type { OrderDto } from "@/services/OrderService";
import { getOrderReviewUrl } from "@/lib/utils/myReviews";

type OrderReviewLinkProps = {
  order: OrderDto;
};

// Only on delivered orders with a product to review; nothing until my reviews
// are loaded, or if that failed
export function OrderReviewLink({ order }: OrderReviewLinkProps) {
  const mine = useAppSelector((state) => state.review.mine);
  const url = mine && getOrderReviewUrl(order, mine);
  if (!url) return null;

  return (
    <ReviewLink
      text="Write a review"
      to={url}
      productName={order.items.map((item) => item.itemName).join(", ")}
      size="md"
    />
  );
}

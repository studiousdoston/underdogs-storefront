import { ReviewLink } from "@/components/ReviewLink";
import { useAppSelector } from "@/hooks";
import type { OrderDto } from "@/services/OrderService";
import { getOrderReviewUrl } from "@/lib/utils/myReviews";
import type { OrderRouteState } from "@/lib/utils/orderUrl";

type OrderReviewLinkProps = {
  order: OrderDto;
  routeState: OrderRouteState; // the link may open the order
};

// Only on delivered orders with a product to review; nothing until my reviews
// are loaded, or if that failed
export function OrderReviewLink({ order, routeState }: OrderReviewLinkProps) {
  const mine = useAppSelector((state) => state.review.mine);
  const url = mine && getOrderReviewUrl(order, mine);
  if (!url) return null;

  return (
    <ReviewLink
      text="Write a review"
      to={url}
      state={routeState}
      productName={order.items.map((item) => item.itemName).join(", ")}
      size="md"
    />
  );
}

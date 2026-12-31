import { ReviewLink } from "@/components/ReviewLink";
import { useAppSelector } from "@/hooks";
import type { OrderItemDto } from "@/services/OrderService";
import { canReviewProduct, findReviewOfProduct } from "@/lib/utils/myReviews";
import { getEditReviewUrl, getNewReviewUrl } from "@/lib/utils/reviewUrl";

type OrderItemReviewLinkProps = {
  orderId: string; // a delivered order
  item: OrderItemDto;
};

// Nothing until my reviews are loaded, or if that failed
export function OrderItemReviewLink({
  orderId,
  item,
}: OrderItemReviewLinkProps) {
  const mine = useAppSelector((state) => state.review.mine);
  if (!mine) return null;

  const review = findReviewOfProduct(mine, item.productId);
  if (review) {
    return (
      <ReviewLink
        text="Change my review"
        to={getEditReviewUrl(review._id)}
        productName={item.itemName}
      />
    );
  }
  if (!canReviewProduct(mine, item.productId)) return null;
  return (
    <ReviewLink
      text="Write a review"
      to={getNewReviewUrl(item._id, orderId)}
      productName={item.itemName}
    />
  );
}

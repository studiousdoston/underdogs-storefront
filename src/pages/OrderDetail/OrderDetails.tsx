import type { OrderDto } from "@/services/OrderService";
import { OrderItems } from "@/components/OrderItems";
import { SummaryLayout } from "@/components/SummaryLayout";
import { useLoadMyReviews } from "@/features/review/useLoadMyReviews";
import { isDelivered } from "@/lib/utils/myReviews";
import { OrderHeading } from "./OrderHeading";
import { OrderAddressBox } from "./OrderAddressBox";
import { OrderItemReviewLink } from "./OrderItemReviewLink";
import { OrderSummaryBox } from "./OrderSummaryBox";

type OrderDetailsProps = {
  order: OrderDto; // paid, delivered or cancelled
};

// Title, date and status; then address + items left, summary right
export function OrderDetails({ order }: OrderDetailsProps) {
  const canReview = isDelivered(order);
  useLoadMyReviews(canReview ? 1 : 0);

  return (
    <>
      <OrderHeading order={order} />
      <SummaryLayout summary={<OrderSummaryBox order={order} />}>
        <OrderAddressBox address={order.orderAddress} />
        <OrderItems
          items={order.items}
          renderAction={
            canReview
              ? (item) => <OrderItemReviewLink orderId={order._id} item={item} />
              : undefined
          }
        />
      </SummaryLayout>
    </>
  );
}

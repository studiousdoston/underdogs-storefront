import type { OrderDto } from "@/services/OrderService";
import { OrderItems } from "@/components/OrderItems";
import { SummaryLayout } from "@/components/SummaryLayout";
import { OrderHeading } from "./OrderHeading";
import { OrderAddressBox } from "./OrderAddressBox";
import { OrderSummaryBox } from "./OrderSummaryBox";

type OrderDetailsProps = {
  order: OrderDto; // paid, delivered or cancelled
};

// Title, date and status; then address + items left, summary right
export function OrderDetails({ order }: OrderDetailsProps) {
  return (
    <>
      <OrderHeading order={order} />
      <SummaryLayout summary={<OrderSummaryBox order={order} />}>
        <OrderAddressBox address={order.orderAddress} />
        <OrderItems items={order.items} />
      </SummaryLayout>
    </>
  );
}

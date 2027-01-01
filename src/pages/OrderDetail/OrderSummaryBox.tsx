import Typography from "@mui/joy/Typography";
import type { OrderDto } from "@/services/OrderService";
import { PriceSummary } from "@/components/PriceSummary";
import {
  getOrderOriginalTotal,
  isShippingUndecided,
} from "@/lib/utils/orderTotals";
import { getTotalToPay } from "@/lib/utils/price";
import { formatShippingFee } from "@/lib/utils/shipping";
import { OrderHelpLink } from "./OrderHelpLink";
import styles from "./OrderSummaryBox.module.css";

type OrderSummaryBoxProps = {
  order: OrderDto;
};

// Saved backend totals, so it shows what the customer paid; no actions except
// the link to the contact form
export function OrderSummaryBox({ order }: OrderSummaryBoxProps) {
  // Cancelled before it was paid: products only, no "Free" shipping
  const shipping = isShippingUndecided(order)
    ? null
    : formatShippingFee(order.orderDelivery);

  return (
    <aside className={styles.box}>
      <Typography level="title-lg" sx={{ mb: 2 }}>
        Summary
      </Typography>
      <PriceSummary
        products={getOrderOriginalTotal(order.items)}
        productsAfterDiscount={order.orderTotal}
        shipping={shipping}
        total={getTotalToPay(order.orderTotal, order.orderDelivery)}
      />
      <OrderHelpLink order={order} />
    </aside>
  );
}

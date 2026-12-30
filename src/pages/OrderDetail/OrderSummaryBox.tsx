import Typography from "@mui/joy/Typography";
import type { OrderDto } from "@/services/OrderService";
import { PriceSummary } from "@/components/PriceSummary";
import { getOrderOriginalTotal } from "@/lib/utils/orderTotals";
import styles from "./OrderSummaryBox.module.css";

type OrderSummaryBoxProps = {
  order: OrderDto;
};

// Saved backend totals, so it shows what the customer paid; no actions
export function OrderSummaryBox({ order }: OrderSummaryBoxProps) {
  return (
    <aside className={styles.box}>
      <Typography level="title-lg" sx={{ mb: 2 }}>
        Summary
      </Typography>
      <PriceSummary
        products={getOrderOriginalTotal(order.items)}
        productsAfterDiscount={order.orderTotal}
        shipping={order.orderDelivery}
      />
    </aside>
  );
}

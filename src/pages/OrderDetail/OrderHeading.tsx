import Typography from "@mui/joy/Typography";
import type { OrderDto } from "@/services/OrderService";
import { OrderStatusLabel } from "@/components/OrderStatusLabel";
import {
  formatOrderDate,
  getOrderNumber,
  type HistoryStatus,
} from "@/lib/utils/orderHistory";
import { READABLE_FONT } from "@/theme";
import styles from "./OrderHeading.module.css";

type OrderHeadingProps = {
  order: OrderDto;
};

// "Order #C4BEC7", then the date and the status label
export function OrderHeading({ order }: OrderHeadingProps) {
  return (
    <div className={styles.heading}>
      {/* Spacing via sx: Joy's Typography margin beats CSS modules */}
      <Typography level="h2" className={styles.title} sx={{ mb: 1 }}>
        Order #{getOrderNumber(order)}
      </Typography>
      <div className={styles.meta}>
        <Typography
          level="body-sm"
          sx={{ fontFamily: READABLE_FONT, color: "#666" }}
        >
          {formatOrderDate(order)}
        </Typography>
        <OrderStatusLabel status={order.orderStatus as HistoryStatus} />
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";
import Typography from "@mui/joy/Typography";
import Button from "@mui/joy/Button";
import type { OrderDto } from "@/services/OrderService";
import { formatMoney, getTotalToPay } from "@/lib/utils/price";
import {
  formatOrderDate,
  getOrderNumber,
  getOrderTitle,
  type HistoryStatus,
} from "@/lib/utils/orderHistory";
import { READABLE_FONT } from "@/theme";
import { OrderStatusLabel } from "@/components/OrderStatusLabel";
import { OrderPhotos } from "./OrderPhotos";
import styles from "./OrderBox.module.css";

type OrderBoxProps = {
  order: OrderDto; // never IN_CART: the list leaves unpaid orders out
};

// Date, number and status on top; photos, title and total, then View details
export function OrderBox({ order }: OrderBoxProps) {
  const total = getTotalToPay(order.orderTotal, order.orderDelivery);

  return (
    <article className={styles.box}>
      <div className={styles.top}>
        <Typography
          level="body-sm"
          sx={{ fontFamily: READABLE_FONT, color: "#666" }}
        >
          {formatOrderDate(order)} · Order #{getOrderNumber(order)}
        </Typography>
        <OrderStatusLabel status={order.orderStatus as HistoryStatus} />
      </div>

      <div className={styles.body}>
        <OrderPhotos items={order.items} />
        <div className={styles.info}>
          <Typography level="title-md" className={styles.title}>
            {getOrderTitle(order.items)}
          </Typography>
          <Typography level="body-sm" sx={{ fontFamily: READABLE_FONT }}>
            Total {formatMoney(total)}
          </Typography>
        </div>
        <Button
          component={Link}
          to={`/orders/${order._id}`}
          variant="outlined"
          className={styles.details}
        >
          View details
        </Button>
      </div>
    </article>
  );
}

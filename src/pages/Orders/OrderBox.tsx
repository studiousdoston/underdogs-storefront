import { Link, useLocation } from "react-router-dom";
import Typography from "@mui/joy/Typography";
import Button from "@mui/joy/Button";
import type { OrderDto } from "@/services/OrderService";
import { formatMoney, getTotalToPay } from "@/lib/utils/price";
import {
  formatOrderDate,
  getOrderNumber,
  type HistoryStatus,
} from "@/lib/utils/orderHistory";
import { getOrderUrl, type OrderRouteState } from "@/lib/utils/orderUrl";
import { OrderStatusLabel } from "@/components/OrderStatusLabel";
import { OrderReviewLink } from "./OrderReviewLink";
import { OrderPhotos } from "./OrderPhotos";
import { OrderTitle } from "./OrderTitle";
import styles from "./OrderBox.module.css";

type OrderBoxProps = {
  order: OrderDto; // never IN_CART: the list leaves unpaid orders out
};

// Date, number and status on top; photos, title and total, then the buttons
export function OrderBox({ order }: OrderBoxProps) {
  const { pathname, search } = useLocation();
  const routeState: OrderRouteState = { ordersUrl: pathname + search };
  const total = getTotalToPay(order.orderTotal, order.orderDelivery);

  return (
    <article className={styles.box}>
      <div className={styles.top}>
        <Typography
          level="body-sm"
          sx={{ color: "#666" }}
        >
          {formatOrderDate(order)} · Order #{getOrderNumber(order)}
        </Typography>
        <OrderStatusLabel status={order.orderStatus as HistoryStatus} />
      </div>

      <div className={styles.body}>
        <OrderPhotos items={order.items} />
        <div className={styles.info}>
          <OrderTitle items={order.items} />
          <Typography level="body-sm">
            Total {formatMoney(total)}
          </Typography>
        </div>
        <div className={styles.actions}>
          <OrderReviewLink order={order} routeState={routeState} />
          <Button
            component={Link}
            to={getOrderUrl(order._id)}
            state={routeState}
            variant="outlined"
          >
            View details
          </Button>
        </div>
      </div>
    </article>
  );
}

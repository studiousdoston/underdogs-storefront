import { Link } from "react-router-dom";
import Typography from "@mui/joy/Typography";
import Button from "@mui/joy/Button";
import type { OrderDto } from "@/services/OrderService";
import { formatMoney, getTotalToPay } from "@/lib/utils/price";
import { formatItemCount, getOrderItemCount } from "@/lib/utils/orderHistory";
import { READABLE_FONT } from "@/theme";
import styles from "./UnpaidOrderBar.module.css";

type UnpaidOrderBarProps = {
  order: OrderDto; // the IN_CART order Checkout would show
};

// Reminder above the list; paying happens on the Checkout page
export function UnpaidOrderBar({ order }: UnpaidOrderBarProps) {
  const total = getTotalToPay(order.orderTotal, order.orderDelivery);

  return (
    <div className={styles.bar} role="status">
      <div>
        <Typography level="title-md">You have an unpaid order.</Typography>
        <Typography level="body-sm" sx={{ fontFamily: READABLE_FONT }}>
          {formatItemCount(getOrderItemCount(order.items))} ·{" "}
          {formatMoney(total)}
        </Typography>
      </div>
      <Button component={Link} to="/checkout" className={styles.button}>
        Continue to checkout
      </Button>
    </div>
  );
}

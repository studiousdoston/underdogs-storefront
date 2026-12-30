import Typography from "@mui/joy/Typography";
import type { OrderDto } from "@/services/OrderService";
import { OrderBox } from "./OrderBox";
import styles from "./OrderList.module.css";

type OrderListProps = {
  orders: OrderDto[]; // already filtered and sorted
};

export function OrderList({ orders }: OrderListProps) {
  if (orders.length === 0) {
    return <Typography level="body-md">No orders here.</Typography>;
  }

  return (
    <div className={styles.list}>
      {orders.map((order) => (
        <OrderBox key={order._id} order={order} />
      ))}
    </div>
  );
}

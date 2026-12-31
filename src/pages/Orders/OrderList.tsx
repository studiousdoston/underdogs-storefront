import Typography from "@mui/joy/Typography";
import { LoadError } from "@/components/LoadError";
import type { OrderDto } from "@/services/OrderService";
import { EMPTY_FILTER_TEXTS, type OrderFilter } from "@/lib/utils/orderFilter";
import { OrderBox } from "./OrderBox";
import styles from "./OrderList.module.css";

type OrderListProps = {
  orders: OrderDto[]; // one page, already filtered and sorted by the backend
  filter: OrderFilter;
  loading: boolean;
  failed: boolean;
  onRetry: () => void;
};

export function OrderList({
  orders,
  filter,
  loading,
  failed,
  onRetry,
}: OrderListProps) {
  if (loading) {
    return (
      <Typography level="body-md" role="status">
        Loading...
      </Typography>
    );
  }
  if (failed) return <LoadError what="your orders" onRetry={onRetry} />;
  if (orders.length === 0) {
    return (
      <Typography level="body-md" role="status">
        {EMPTY_FILTER_TEXTS[filter]}
      </Typography>
    );
  }

  return (
    <div className={styles.list}>
      {orders.map((order) => (
        <OrderBox key={order._id} order={order} />
      ))}
    </div>
  );
}

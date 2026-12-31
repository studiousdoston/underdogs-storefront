import { useEffect, useState } from "react";
import Typography from "@mui/joy/Typography";
import { useAppDispatch, useAppSelector } from "@/hooks";
import { fetchMyOrders } from "@/features/order/orderSlice";
import { useLoadMyReviews } from "@/features/review/useLoadMyReviews";
import { findCheckoutOrder } from "@/lib/utils/checkout";
import { getHistoryOrders, type OrderFilter } from "@/lib/utils/orderHistory";
import { UnpaidOrderBar } from "./UnpaidOrderBar";
import { OrderFilters } from "./OrderFilters";
import { OrderList } from "./OrderList";
import { EmptyOrders } from "./EmptyOrders";
import styles from "./OrderHistory.module.css";

// Loads the member's orders: unpaid order bar, then filters and the paid orders
export function OrderHistory() {
  const dispatch = useAppDispatch();
  const { orders, status } = useAppSelector((state) => state.order);
  const [filter, setFilter] = useState<OrderFilter>("ALL");
  // Orders already in Redux may be stale, so wait for this page's own load
  // instead of flashing the empty message or old orders
  const [firstLoadDone, setFirstLoadDone] = useState(false);
  useLoadMyReviews(); // for the "Write a review" buttons

  useEffect(() => {
    dispatch(fetchMyOrders()).finally(() => setFirstLoadDone(true));
  }, [dispatch]);

  if (!firstLoadDone) {
    return <Typography level="body-md">Loading your orders...</Typography>;
  }
  if (status === "failed") {
    return (
      <Typography level="body-md" sx={{ color: "#d32f2f" }}>
        Could not load your orders. Please refresh the page.
      </Typography>
    );
  }

  const unpaidOrder = findCheckoutOrder(orders);
  const hasHistory = getHistoryOrders(orders, "ALL").length > 0;

  return (
    <div className={styles.history}>
      {unpaidOrder && <UnpaidOrderBar order={unpaidOrder} />}
      {hasHistory ? (
        <>
          <OrderFilters value={filter} onChange={setFilter} />
          <OrderList orders={getHistoryOrders(orders, filter)} />
        </>
      ) : (
        <EmptyOrders />
      )}
    </div>
  );
}

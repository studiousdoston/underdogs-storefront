import { useEffect, useState } from "react";
import Typography from "@mui/joy/Typography";
import { useAppDispatch, useAppSelector } from "@/hooks";
import { fetchMyOrders } from "@/features/order/orderSlice";
import { findCheckoutOrder } from "@/lib/utils/checkout";
import { OrderItems } from "@/components/OrderItems";
import { SummaryLayout } from "@/components/SummaryLayout";
import { DeliveryAddress } from "./DeliveryAddress";
import { CheckoutSummary } from "./CheckoutSummary";
import { EmptyCheckout } from "./EmptyCheckout";

// Loads the unpaid order and lays out address + items (left) and summary (right)
export function CheckoutContent() {
  const dispatch = useAppDispatch();
  const { orders, status } = useAppSelector((state) => state.order);
  // Only this page's first load shows "Loading": orders already in Redux may be
  // stale, and later reloads (after a failed payment) keep the page on screen
  const [firstLoadDone, setFirstLoadDone] = useState(false);

  useEffect(() => {
    dispatch(fetchMyOrders()).finally(() => setFirstLoadDone(true));
  }, [dispatch]);

  if (!firstLoadDone) {
    return <Typography level="body-md">Loading your order...</Typography>;
  }

  const order = findCheckoutOrder(orders);
  if (!order) {
    if (status === "failed") {
      return (
        <Typography level="body-md" sx={{ color: "#d32f2f" }}>
          Could not load your order. Please refresh the page.
        </Typography>
      );
    }
    return <EmptyCheckout />;
  }

  return (
    <SummaryLayout summary={<CheckoutSummary order={order} />}>
      <DeliveryAddress />
      <OrderItems items={order.items} />
    </SummaryLayout>
  );
}

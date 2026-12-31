import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import Typography from "@mui/joy/Typography";
import { useAppDispatch, useAppSelector } from "@/hooks";
import { fetchOrderById } from "@/features/order/orderSlice";
import { OrderStatus } from "@/lib/enums/order.enum";
import { OrderNotFound } from "./OrderNotFound";
import { OrderDetails } from "./OrderDetails";

type OrderDetailContentProps = {
  orderId: string;
};

// Shows the order from the My orders list right away (if it is there) while the
// fresh copy loads; the loading message only when there is nothing to show yet
export function OrderDetailContent({ orderId }: OrderDetailContentProps) {
  const dispatch = useAppDispatch();
  const { history, current, currentId, currentError } = useAppSelector(
    (state) => state.order,
  );

  useEffect(() => {
    dispatch(fetchOrderById(orderId));
  }, [dispatch, orderId]);

  // Until this order's request starts, current/currentError describe the last one
  const isThisRequest = currentId === orderId;
  const freshOrder = isThisRequest ? current : null;
  const listOrder = history.orders.find((o) => o._id === orderId);
  const order = freshOrder ?? listOrder ?? null;

  // A 404 wins over the list copy: the order is gone or not this member's
  if (isThisRequest && currentError === "NOT_FOUND") return <OrderNotFound />;
  if (!order) {
    if (isThisRequest && currentError === "FAILED") {
      return (
        <Typography level="body-md" sx={{ color: "#d32f2f" }}>
          Could not load this order. Please refresh the page.
        </Typography>
      );
    }
    return <Typography level="body-md">Loading your order...</Typography>;
  }
  // Unpaid orders are paid on Checkout, which has the address choice and Pay
  if (order.orderStatus === OrderStatus.IN_CART) {
    return <Navigate to="/checkout" replace />;
  }
  return <OrderDetails order={order} />;
}

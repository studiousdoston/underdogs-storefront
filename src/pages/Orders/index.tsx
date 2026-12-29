import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { StoreHeader } from "../../components/StoreHeader";
import { PageIntro } from "../../components/PageIntro";
import { OrderTabs } from "../../components/OrderTabs";
import { OrderCard } from "../../components/OrderCard";
import { Footer } from "../../components/Footer";
import styles from "./Orders.module.css";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { fetchMyOrders, deleteOrder } from "../../features/order/orderSlice";
import { Typography } from "@mui/joy";

const TAB_TO_STATUS: Record<string, "IN_CART" | "PAID" | "DELIVERED"> = {
  "In the cart": "IN_CART",
  "On the process": "PAID",
  "Finished Orders": "DELIVERED",
};

export default function Orders() {
  const dispatch = useAppDispatch();
  const { orders, status } = useAppSelector((state) => state.order);
  // Checkout sends { tab: "On the process" } after paying
  const requestedTab = (useLocation().state as { tab?: string } | null)?.tab;
  const [activeTab, setActiveTab] = useState(
    requestedTab && requestedTab in TAB_TO_STATUS
      ? requestedTab
      : "In the cart",
  );

  useEffect(() => {
    dispatch(fetchMyOrders());
  }, [dispatch]);

  const filteredOrders = orders.filter(
    (order) => order.orderStatus === TAB_TO_STATUS[activeTab],
  );

  return (
    <>
      <StoreHeader />

      <PageIntro
        title="My Orders"
        description="A workout outfit is never complete without sports accessories. Because the devil is in the detail, our sports accessories ensure you're ready for every session."
        imageUrl="/header2.webp"
      />

      <div className={styles.content}>
        <div className={styles.main}>
          <OrderTabs activeTab={activeTab} onChange={setActiveTab} />

          {status === "loading" ? (
            <Typography level="body-sm">Loading orders...</Typography>
          ) : filteredOrders.length === 0 ? (
            <Typography level="body-sm">No orders here yet.</Typography>
          ) : (
            filteredOrders.map((order) => (
              <OrderCard
                key={order._id}
                orderId={order._id}
                status={order.orderStatus}
                items={order.items}
                orderTotal={order.orderTotal}
                delivery={order.orderDelivery}
                onCancel={(id) => dispatch(deleteOrder(id))}
              />
            ))
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}

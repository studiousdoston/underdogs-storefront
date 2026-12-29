import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Typography from "@mui/joy/Typography";
import Button from "@mui/joy/Button";
import { useAppDispatch, useAppSelector } from "@/hooks";
import { deleteOrder, payOrder } from "@/features/order/orderSlice";
import type { OrderDto } from "@/services/OrderService";
import { PriceSummary } from "@/components/PriceSummary";
import { getOrderOriginalTotal } from "@/lib/utils/orderTotals";
import { formatMoney, getTotalToPay } from "@/lib/utils/price";
import { PAID_ORDERS_TAB } from "@/lib/utils/checkout";
import { sweetConfirmDialog } from "@/lib/sweetAlert";
import styles from "./CheckoutSummary.module.css";

type CheckoutSummaryProps = {
  order: OrderDto;
};

export function CheckoutSummary({ order }: CheckoutSummaryProps) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { selectedAddressId, status: addressStatus } = useAppSelector(
    (state) => state.address,
  );
  const [paying, setPaying] = useState(false);
  // Saved backend totals; the same sum as the Total line of PriceSummary
  const total = getTotalToPay(order.orderTotal, order.orderDelivery);
  // Hint only once addresses are loaded, so it doesn't flash while loading
  const needsAddress = !selectedAddressId && addressStatus === "succeeded";

  async function handlePay() {
    if (!selectedAddressId) return;
    setPaying(true);
    const result = await dispatch(
      payOrder({ orderId: order._id, addressId: selectedAddressId }),
    );
    setPaying(false);
    if (payOrder.fulfilled.match(result)) {
      navigate("/orders", { state: { tab: PAID_ORDERS_TAB } });
    }
  }

  async function handleCancel() {
    const confirmed = await sweetConfirmDialog(
      "Cancel this order?",
      "This will permanently remove the ordered products. This cannot be undone.",
      "Yes, cancel it",
    );
    if (confirmed) dispatch(deleteOrder(order._id));
  }

  return (
    <aside className={styles.box}>
      <Typography level="title-lg" sx={{ mb: 2 }}>
        Summary
      </Typography>
      <PriceSummary
        products={getOrderOriginalTotal(order.items)}
        productsAfterDiscount={order.orderTotal}
        shipping={order.orderDelivery}
      />

      <div className={styles.actions}>
        {needsAddress && (
          <Typography level="body-sm" role="alert" sx={{ color: "#d32f2f" }}>
            Add a delivery address to continue.
          </Typography>
        )}
        <Button
          size="lg"
          fullWidth
          loading={paying}
          disabled={paying || !selectedAddressId}
          onClick={handlePay}
        >
          Pay {formatMoney(total)}
        </Button>
        <Button
          size="sm"
          variant="plain"
          color="neutral"
          onClick={handleCancel}
        >
          Cancel order
        </Button>
      </div>
    </aside>
  );
}

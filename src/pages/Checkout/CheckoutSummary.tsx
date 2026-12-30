import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Typography from "@mui/joy/Typography";
import Button from "@mui/joy/Button";
import { useAppDispatch, useAppSelector } from "@/hooks";
import { deleteOrder, payOrder } from "@/features/order/orderSlice";
import type { OrderDto } from "@/services/OrderService";
import { PriceSummary } from "@/components/PriceSummary";
import { getOrderOriginalTotal } from "@/lib/utils/orderTotals";
import { formatMoney } from "@/lib/utils/price";
import { sweetConfirmDialog } from "@/lib/sweetAlert";
import { PricesError } from "./PricesError";
import { useCheckoutTotals } from "./useCheckoutTotals";
import styles from "./CheckoutSummary.module.css";

type CheckoutSummaryProps = {
  order: OrderDto;
  onReload: () => Promise<void>; // order, shipping settings and addresses
};

export function CheckoutSummary({ order, onReload }: CheckoutSummaryProps) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { selectedAddressId, status: addressStatus } = useAppSelector(
    (state) => state.address,
  );
  const [paying, setPaying] = useState(false);
  // One result for the shipping line, the Pay button and the payment itself
  const { failed, totals, shippingText } = useCheckoutTotals(order);
  // Hint only once addresses are loaded, so it doesn't flash while loading
  const needsAddress = !selectedAddressId && addressStatus === "succeeded";

  async function handlePay() {
    if (!selectedAddressId || !totals) return;
    setPaying(true);
    const result = await dispatch(
      payOrder({
        orderId: order._id,
        addressId: selectedAddressId,
        shippingFee: totals.shippingFee,
      }),
    );
    if (payOrder.fulfilled.match(result)) {
      navigate("/orders");
      return;
    }
    // e.g. "Prices have changed": Pay waits until the new total is shown
    await onReload();
    setPaying(false);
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
        shipping={shippingText}
        total={totals?.total ?? null}
      />
      {failed && <PricesError onRetry={onReload} />}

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
          disabled={paying || !totals}
          onClick={handlePay}
        >
          {totals ? `Pay ${formatMoney(totals.total)}` : "Pay"}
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

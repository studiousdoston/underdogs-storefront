import Typography from "@mui/joy/Typography";
import { useAppSelector } from "@/hooks";
import { findCheckoutOrder } from "@/lib/utils/checkout";
import { OrderItems } from "@/components/OrderItems";
import { SummaryLayout } from "@/components/SummaryLayout";
import { DeliveryAddress } from "./DeliveryAddress";
import { CheckoutSummary } from "./CheckoutSummary";
import { EmptyCheckout } from "./EmptyCheckout";
import { useCheckoutData } from "./useCheckoutData";

// Loads the unpaid order and lays out address + items (left) and summary (right)
export function CheckoutContent() {
  const { orders, status } = useAppSelector((state) => state.order);
  const { firstLoadDone, reload } = useCheckoutData();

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
    <SummaryLayout
      summary={<CheckoutSummary order={order} onReload={reload} />}
    >
      <DeliveryAddress />
      <OrderItems items={order.items} />
    </SummaryLayout>
  );
}

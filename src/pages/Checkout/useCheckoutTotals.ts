import { useAppSelector } from "@/hooks";
import { getCheckoutTotals, type CheckoutTotals } from "@/lib/utils/checkout";
import { formatShippingFee } from "@/lib/utils/shipping";
import type { OrderDto } from "@/services/OrderService";

type CheckoutPrices = {
  failed: boolean;
  totals: CheckoutTotals | null; // null: nothing can be paid yet
  shippingText: string | null; // null hides the shipping line
};

// The fee and total for the selected address. No totals while the order or the
// shipping settings load or failed, or without an address
export function useCheckoutTotals(order: OrderDto): CheckoutPrices {
  const orderStatus = useAppSelector((state) => state.order.unpaidStatus);
  const { shipping, shippingStatus } = useAppSelector((state) => state.cart);
  const {
    addresses,
    selectedAddressId,
    status: addressStatus,
  } = useAppSelector((state) => state.address);
  const address = addresses.find((a) => a._id === selectedAddressId);

  if (orderStatus === "failed" || shippingStatus === "failed") {
    return { failed: true, totals: null, shippingText: null };
  }

  const isLoadingAddress =
    !address && (addressStatus === "idle" || addressStatus === "loading");
  const isLoaded =
    orderStatus === "succeeded" && shippingStatus === "succeeded";
  if (!isLoaded || !shipping || isLoadingAddress) {
    return { failed: false, totals: null, shippingText: "Loading..." };
  }
  if (!address) {
    return { failed: false, totals: null, shippingText: "Choose an address" };
  }

  const totals = getCheckoutTotals(order, address, shipping);
  return {
    failed: false,
    totals,
    shippingText: formatShippingFee(totals.shippingFee),
  };
}

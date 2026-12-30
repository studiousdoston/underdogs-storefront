import type { OrderDto } from "@/services/OrderService";
import type { AddressLines } from "@/lib/types/address";
import type { ShippingSettings } from "@/lib/types/setting";
import { OrderStatus } from "@/lib/enums/order.enum";
import { getTotalToPay } from "@/lib/utils/price";
import { getShippingFee } from "@/lib/utils/shipping";

// The member's unpaid order; the backend may keep an empty IN_CART order, which counts as none
export function findCheckoutOrder(orders: OrderDto[]): OrderDto | null {
  return (
    orders.find(
      (o) => o.orderStatus === OrderStatus.IN_CART && o.items.length > 0,
    ) ?? null
  );
}

export type CheckoutTotals = { shippingFee: number; total: number };

// What the customer sees and pays for this order at this address
export function getCheckoutTotals(
  order: OrderDto,
  address: AddressLines,
  settings: ShippingSettings,
): CheckoutTotals {
  const shippingFee = getShippingFee(
    address.country,
    order.orderTotal,
    settings,
  );
  return { shippingFee, total: getTotalToPay(order.orderTotal, shippingFee) };
}

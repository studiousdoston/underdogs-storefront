import type { OrderDto } from "@/services/OrderService";
import { OrderStatus } from "@/lib/enums/order.enum";

// The member's unpaid order; the backend may keep an empty IN_CART order, which counts as none
export function findCheckoutOrder(orders: OrderDto[]): OrderDto | null {
  return (
    orders.find(
      (o) => o.orderStatus === OrderStatus.IN_CART && o.items.length > 0,
    ) ?? null
  );
}

// Orders page tab that shows paid orders; passed as router state after paying
export const PAID_ORDERS_TAB = "On the process";

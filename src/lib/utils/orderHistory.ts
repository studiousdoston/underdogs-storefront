import type { OrderDto, OrderItemDto } from "@/services/OrderService";
import { OrderStatus } from "@/lib/enums/order.enum";
import { formatDate } from "@/lib/utils/date";

// Statuses shown on the My orders page; unpaid (IN_CART) orders never are
export type HistoryStatus = Exclude<OrderStatus, OrderStatus.IN_CART>;

export const ORDER_STATUS_NAMES: Record<HistoryStatus, string> = {
  [OrderStatus.PAID]: "Preparing",
  [OrderStatus.DELIVERED]: "Delivered",
  [OrderStatus.CANCELLED]: "Cancelled",
};

// When the order was paid; old orders have no orderPaidAt, so use createdAt
function getOrderDateValue(order: OrderDto): string {
  return order.orderPaidAt ?? order.createdAt;
}

// "30 December 2026"
export function formatOrderDate(order: OrderDto): string {
  return formatDate(getOrderDateValue(order));
}

// Last 6 characters of the id in capitals, e.g. "4F9A1C"
export function getOrderNumber(order: Pick<OrderDto, "_id">): string {
  return order._id.slice(-6).toUpperCase();
}

// After the first product's name: " and 2 more items", or nothing
export function formatMoreItems(count: number): string {
  return count === 0 ? "" : ` and ${formatItemCount(count, "more ")}`;
}

// "1 item", "3 items"; prefix goes before the word, e.g. "2 more items"
export function formatItemCount(count: number, prefix = ""): string {
  return `${count} ${prefix}${count === 1 ? "item" : "items"}`;
}

// Total pieces in the order, counting quantities
export function getOrderItemCount(items: OrderItemDto[]): number {
  return items.reduce((sum, i) => sum + i.itemQuantity, 0);
}

// In My orders, and the store takes messages about it: paid once. Same rule as
// the backend's visibleOrders.ts
export function isInOrderHistory(order: OrderDto): boolean {
  if (order.orderStatus === OrderStatus.IN_CART) return false;
  return (
    order.orderStatus !== OrderStatus.CANCELLED || Boolean(order.orderPaidAt)
  );
}

// "#A1B2C3 · 30 December 2026 · Chaos Tees and 2 more items"
export function formatOrderChoice(order: OrderDto): string {
  const [first, ...rest] = order.items;
  const parts = [`#${getOrderNumber(order)}`, formatOrderDate(order)];
  if (first) parts.push(`${first.itemName}${formatMoreItems(rest.length)}`);
  return parts.join(" · ");
}

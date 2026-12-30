import type { OrderDto, OrderItemDto } from "@/services/OrderService";
import { OrderStatus } from "@/lib/enums/order.enum";

// Statuses shown on the My orders page; unpaid (IN_CART) orders never are
export type HistoryStatus = Exclude<OrderStatus, OrderStatus.IN_CART>;
export type OrderFilter = "ALL" | HistoryStatus;

export const ORDER_STATUS_NAMES: Record<HistoryStatus, string> = {
  [OrderStatus.PAID]: "Preparing",
  [OrderStatus.DELIVERED]: "Delivered",
  [OrderStatus.CANCELLED]: "Cancelled",
};

// No timeZone option: the browser formats in the customer's own time zone
const ORDER_DATE_FORMAT = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

// When the order was paid; old orders have no orderPaidAt, so use createdAt
function getOrderDateValue(order: OrderDto): string {
  return order.orderPaidAt ?? order.createdAt;
}

// "30 December 2026"
export function formatOrderDate(order: OrderDto): string {
  return ORDER_DATE_FORMAT.format(new Date(getOrderDateValue(order)));
}

// Last 6 characters of the id in capitals, e.g. "4F9A1C"
export function getOrderNumber(order: OrderDto): string {
  return order._id.slice(-6).toUpperCase();
}

// "Chaos Tees", or "Chaos Tees and 2 more items"
export function getOrderTitle(items: OrderItemDto[]): string {
  const [first, ...rest] = items;
  if (!first) return "";
  if (rest.length === 0) return first.itemName;
  return `${first.itemName} and ${formatItemCount(rest.length, "more ")}`;
}

// "1 item", "3 items"; prefix goes before the word, e.g. "2 more items"
export function formatItemCount(count: number, prefix = ""): string {
  return `${count} ${prefix}${count === 1 ? "item" : "items"}`;
}

// Total pieces in the order, counting quantities
export function getOrderItemCount(items: OrderItemDto[]): number {
  return items.reduce((sum, i) => sum + i.itemQuantity, 0);
}

function isHistoryOrder(order: OrderDto): boolean {
  return order.orderStatus !== OrderStatus.IN_CART;
}

function matchesFilter(order: OrderDto, filter: OrderFilter): boolean {
  return filter === "ALL" || order.orderStatus === filter;
}

function byNewestDate(a: OrderDto, b: OrderDto): number {
  return Date.parse(getOrderDateValue(b)) - Date.parse(getOrderDateValue(a));
}

// Orders for the list: no unpaid ones, only the chosen status, newest first
export function getHistoryOrders(
  orders: OrderDto[],
  filter: OrderFilter,
): OrderDto[] {
  return orders
    .filter((o) => isHistoryOrder(o) && matchesFilter(o, filter))
    .sort(byNewestDate);
}

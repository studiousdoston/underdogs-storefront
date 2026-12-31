import { OrderStatus } from "@/lib/enums/order.enum";
import type { HistoryStatus } from "@/lib/utils/orderHistory";

export type OrderFilter = "ALL" | HistoryStatus;

export const ORDER_FILTERS: OrderFilter[] = [
  "ALL",
  OrderStatus.PAID,
  OrderStatus.DELIVERED,
  OrderStatus.CANCELLED,
];

export const EMPTY_FILTER_TEXTS: Record<OrderFilter, string> = {
  ALL: "No orders.",
  [OrderStatus.PAID]: "No orders being prepared.",
  [OrderStatus.DELIVERED]: "No delivered orders.",
  [OrderStatus.CANCELLED]: "No cancelled orders.",
};

// "?status=DELIVERED" value as a filter; anything unknown is "ALL"
export function parseOrderFilter(raw: string | null): OrderFilter {
  return ORDER_FILTERS.find((filter) => filter === raw) ?? "ALL";
}

// "ALL" is left out of the address and of the request (an empty status is a 400)
export function toStatusParam(filter: OrderFilter): HistoryStatus | undefined {
  return filter === "ALL" ? undefined : filter;
}

export const ORDERS_URL = "/orders";

// Router state of a link to an order: the page and filter of My orders it was
// opened from. Stays after a refresh; missing when opened directly
export type OrderRouteState = { ordersUrl?: string };

export function getOrderUrl(orderId: string): string {
  return `${ORDERS_URL}/${orderId}`;
}

// Where "Back to my orders" goes
export function getOrdersUrl(state: unknown): string {
  return (state as OrderRouteState | null)?.ordersUrl ?? ORDERS_URL;
}

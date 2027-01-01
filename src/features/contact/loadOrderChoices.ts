import { isNotFoundError } from "@/lib/utils/apiError";
import { isInOrderHistory } from "@/lib/utils/orderHistory";
import OrderService, { type OrderDto } from "@/services/OrderService";

const orderService = new OrderService();

export type OrderChoices = {
  orders: OrderDto[]; // the newest ones, and the asked one if it is older
  missingId: string | null; // the asked order, if the customer doesn't have it
};

async function findOlderOrder(orderId: string): Promise<OrderDto | null> {
  try {
    const order = await orderService.getOrderById(orderId);
    return isInOrderHistory(order) ? order : null;
  } catch (err) {
    if (isNotFoundError(err)) return null;
    throw err;
  }
}

// The orders a customer can write about. orderId: the one in the address
export async function loadOrderChoices(
  orderId: string | null,
): Promise<OrderChoices> {
  const { data: orders } = await orderService.getOrderHistory(1, "ALL");
  const isListed = orders.some(({ _id }) => _id === orderId);
  if (!orderId || isListed) return { orders, missingId: null };

  const older = await findOlderOrder(orderId);
  return older
    ? { orders: [...orders, older], missingId: null }
    : { orders, missingId: orderId };
}

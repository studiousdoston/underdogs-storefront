import type { OrderDto, OrderItemDto } from "@/services/OrderService";
import { OrderStatus } from "@/lib/enums/order.enum";
import { getColorName } from "@/lib/utils/color";
import { roundPrice } from "@/lib/utils/price";
import { formatSize } from "@/lib/utils/size";
import { resolveImageUrl } from "@/lib/types/product";

// Full image URL, or the product placeholder when the item has no image
export function getOrderItemImageUrl(item: OrderItemDto): string {
  return resolveImageUrl(item.itemImage);
}

// "Black · Size L · Qty 2"; old orders have no color
export function formatOrderItemDetails(item: OrderItemDto): string {
  const details = [formatSize(item.itemSize, true), `Qty ${item.itemQuantity}`];
  if (item.itemColor) details.unshift(getColorName(item.itemColor));
  return details.join(" · ");
}

// Old order items have no itemOriginalPrice, so they count as no discount
export function getOrderItemOriginalPrice(item: OrderItemDto): number {
  return item.itemOriginalPrice ?? item.itemPriceAtPurchase;
}

export function getOrderItemDiscount(item: OrderItemDto): number {
  return item.itemOriginalPrice === undefined ? 0 : (item.itemDiscount ?? 0);
}

// What this line costs: price paid per item x quantity
export function getOrderItemLineTotal(item: OrderItemDto): number {
  return roundPrice(item.itemPriceAtPurchase * item.itemQuantity);
}

// Products total at original prices, for the Products line of the summary
export function getOrderOriginalTotal(items: OrderItemDto[]): number {
  return roundPrice(
    items.reduce(
      (sum, i) => sum + getOrderItemOriginalPrice(i) * i.itemQuantity,
      0,
    ),
  );
}

// The fee is set when paying; until then orderDelivery is 0, which isn't "free".
// Also true for orders cancelled before they were paid
export function isShippingUndecided(order: OrderDto): boolean {
  if (order.orderStatus === OrderStatus.IN_CART) return true;
  return (
    order.orderStatus === OrderStatus.CANCELLED &&
    !order.orderPaidAt &&
    order.orderDelivery === 0
  );
}

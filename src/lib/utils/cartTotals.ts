import type { CartLineItem } from "@/features/cart/cartSlice";
import type { ShippingSettings } from "@/lib/types/setting";
import { roundPrice } from "@/lib/utils/price";

// Products total after discounts
export function getCartSubtotal(items: CartLineItem[]): number {
  return roundPrice(
    items.reduce((sum, i) => sum + i.itemPrice * i.itemQuantity, 0),
  );
}

// Products total at original prices; old items without one use itemPrice
export function getCartOriginalTotal(items: CartLineItem[]): number {
  return roundPrice(
    items.reduce(
      (sum, i) => sum + (i.itemOriginalPrice ?? i.itemPrice) * i.itemQuantity,
      0,
    ),
  );
}

// 0 once the subtotal reaches freeShippingFrom, like the backend's getShippingFee
export function getShippingFee(
  subtotal: number,
  shipping: ShippingSettings,
): number {
  return subtotal >= shipping.freeShippingFrom ? 0 : shipping.shippingFee;
}

// How much more the customer must add to reach free shipping (0 when reached)
export function getAmountToFreeShipping(
  subtotal: number,
  shipping: ShippingSettings,
): number {
  return roundPrice(Math.max(0, shipping.freeShippingFrom - subtotal));
}

// True when no order ever pays shipping, so the free shipping message is pointless
export function isShippingAlwaysFree(shipping: ShippingSettings): boolean {
  return shipping.shippingFee <= 0 || shipping.freeShippingFrom <= 0;
}

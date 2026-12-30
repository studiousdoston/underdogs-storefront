import type { CartLineItem } from "@/features/cart/cartSlice";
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

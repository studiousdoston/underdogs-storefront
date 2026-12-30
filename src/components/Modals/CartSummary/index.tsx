import type { CartLineItem } from "@/features/cart/cartSlice";
import type { ShippingSettings } from "@/lib/types/setting";
import { getCartOriginalTotal, getCartSubtotal } from "@/lib/utils/cartTotals";
import { getAmountToFreeShipping, isKoreaAlwaysFree } from "@/lib/utils/shipping";
import { PriceSummary } from "../../PriceSummary";
import { FreeShippingNote } from "./FreeShippingNote";
import styles from "./CartSummary.module.css";

type CartSummaryProps = {
  items: CartLineItem[];
  shipping: ShippingSettings | null; // null hides the free shipping note
};

export function CartSummary({ items, shipping }: CartSummaryProps) {
  const subtotal = getCartSubtotal(items); // after discounts

  return (
    <div className={styles.summary}>
      <PriceSummary
        products={getCartOriginalTotal(items)}
        productsAfterDiscount={subtotal}
        shipping="Calculated at checkout" // depends on the delivery country
        total={subtotal}
      />
      {shipping && !isKoreaAlwaysFree(shipping) && (
        <FreeShippingNote
          amountLeft={getAmountToFreeShipping(subtotal, shipping)}
        />
      )}
    </div>
  );
}

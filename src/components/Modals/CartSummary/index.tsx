import type { CartLineItem } from "@/features/cart/cartSlice";
import type { ShippingSettings } from "@/lib/types/setting";
import {
  getAmountToFreeShipping,
  getCartOriginalTotal,
  getCartSubtotal,
  getShippingFee,
  isShippingAlwaysFree,
} from "@/lib/utils/cartTotals";
import { PriceSummary } from "../../PriceSummary";
import { FreeShippingNote } from "./FreeShippingNote";
import styles from "./CartSummary.module.css";

type CartSummaryProps = {
  items: CartLineItem[];
  shipping: ShippingSettings | null; // null hides shipping, total and free shipping
};

export function CartSummary({ items, shipping }: CartSummaryProps) {
  const subtotal = getCartSubtotal(items); // after discounts

  return (
    <div className={styles.summary}>
      <PriceSummary
        products={getCartOriginalTotal(items)}
        productsAfterDiscount={subtotal}
        shipping={shipping ? getShippingFee(subtotal, shipping) : null}
      />
      {shipping && !isShippingAlwaysFree(shipping) && (
        <FreeShippingNote
          amountLeft={getAmountToFreeShipping(subtotal, shipping)}
        />
      )}
    </div>
  );
}

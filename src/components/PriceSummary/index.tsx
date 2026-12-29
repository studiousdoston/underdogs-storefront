import {
  formatMoney,
  getDiscountAmount,
  getTotalToPay,
} from "@/lib/utils/price";
import { SummaryRow } from "./SummaryRow";
import styles from "./PriceSummary.module.css";

const DISCOUNT_COLOR = "#d32f2f"; // same red as discounted prices

type PriceSummaryProps = {
  products: number; // total at original prices
  productsAfterDiscount: number; // total actually charged for the products
  shipping: number | null; // null when unknown: hides shipping and total
};

export function PriceSummary({
  products,
  productsAfterDiscount,
  shipping,
}: PriceSummaryProps) {
  const discount = getDiscountAmount(products, productsAfterDiscount);

  return (
    <div className={styles.summary}>
      <SummaryRow label="Products" value={formatMoney(products)} />
      {discount > 0 && (
        <SummaryRow
          label="Discount"
          value={`-${formatMoney(discount)}`}
          color={DISCOUNT_COLOR}
        />
      )}
      {shipping !== null && (
        <>
          <SummaryRow
            label="Shipping"
            value={shipping === 0 ? "Free" : formatMoney(shipping)}
          />
          <SummaryRow
            label="Total"
            value={formatMoney(getTotalToPay(productsAfterDiscount, shipping))}
            strong
          />
        </>
      )}
    </div>
  );
}

import { formatMoney, getDiscountAmount } from "@/lib/utils/price";
import { SummaryRow } from "./SummaryRow";
import styles from "./PriceSummary.module.css";

const DISCOUNT_COLOR = "#d32f2f"; // same red as discounted prices

type PriceSummaryProps = {
  products: number; // total at original prices
  productsAfterDiscount: number; // total actually charged for the products
  shipping: string | null; // e.g. "$4.00" or "Free"; null hides the line
  total: number | null; // null hides the line
};

export function PriceSummary({
  products,
  productsAfterDiscount,
  shipping,
  total,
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
        <SummaryRow label="Shipping" value={shipping} />
      )}
      {total !== null && (
        <SummaryRow label="Total" value={formatMoney(total)} strong />
      )}
    </div>
  );
}

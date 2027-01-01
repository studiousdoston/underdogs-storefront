import { OTHER_COUNTRIES, SHIPPING_TIMES } from "@/lib/texts/shipping";
import type { ShippingSettings } from "@/lib/types/setting";
import { getCountryName } from "@/lib/utils/country";
import { formatKoreanShipping, formatShippingFee } from "@/lib/utils/shipping";
import { ShippingRow } from "./ShippingRow";
import styles from "./Shipping.module.css";

type ShippingTableProps = {
  shipping: ShippingSettings | null; // null: no prices (yet)
  failed: boolean;
};

export function ShippingTable({ shipping, failed }: ShippingTableProps) {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th scope="col">Where</th>
          <th scope="col">Time</th>
          <th scope="col">Cost</th>
        </tr>
      </thead>
      <tbody>
        <ShippingRow
          where={getCountryName()}
          time={SHIPPING_TIMES.korea}
          cost={shipping && formatKoreanShipping(shipping)}
          failed={failed}
        />
        <ShippingRow
          where={OTHER_COUNTRIES}
          time={SHIPPING_TIMES.abroad}
          cost={shipping && formatShippingFee(shipping.shippingFeeAbroad)}
          failed={failed}
        />
      </tbody>
    </table>
  );
}

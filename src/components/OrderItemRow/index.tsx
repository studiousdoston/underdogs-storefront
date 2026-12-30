import Typography from "@mui/joy/Typography";
import type { OrderItemDto } from "@/services/OrderService";
import {
  getOrderItemDiscount,
  getOrderItemImageUrl,
  getOrderItemLineTotal,
  getOrderItemOriginalPrice,
} from "@/lib/utils/orderTotals";
import { formatMoney } from "@/lib/utils/price";
import { formatSize } from "@/lib/utils/size";
import { Price } from "../Price";
import styles from "./OrderItemRow.module.css";

type OrderItemRowProps = {
  item: OrderItemDto;
  showImage?: boolean; // shows the product photo on the left
};

//* Name, size and quantity on the left; price per item and line total on the right
export function OrderItemRow({ item, showImage = false }: OrderItemRowProps) {
  return (
    <div className={styles.row}>
      {showImage && (
        <img
          src={getOrderItemImageUrl(item)}
          alt={item.itemName}
          className={styles.image}
        />
      )}
      <div className={styles.info}>
        <Typography level="body-sm">{item.itemName}</Typography>
        <Typography level="body-xs">
          {formatSize(item.itemSize, true)} · Qty {item.itemQuantity}
        </Typography>
      </div>
      <div className={styles.prices}>
        <Price
          price={getOrderItemOriginalPrice(item)}
          discount={getOrderItemDiscount(item)}
          level="body-sm"
        />
        {/* With quantity 1 the line total equals the price, so it is hidden */}
        {item.itemQuantity > 1 && (
          <Typography level="title-sm">
            {formatMoney(getOrderItemLineTotal(item))}
          </Typography>
        )}
      </div>
    </div>
  );
}

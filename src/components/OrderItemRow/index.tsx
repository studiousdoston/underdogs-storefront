import type { ReactNode } from "react";
import Typography from "@mui/joy/Typography";
import type { OrderItemDto } from "@/services/OrderService";
import {
  formatOrderItemDetails,
  getOrderItemDiscount,
  getOrderItemImageUrl,
  getOrderItemLineTotal,
  getOrderItemOriginalPrice,
} from "@/lib/utils/orderTotals";
import { formatMoney } from "@/lib/utils/price";
import { ProductLink } from "../ProductLink";
import { Price } from "../Price";
import styles from "./OrderItemRow.module.css";

type OrderItemRowProps = {
  item: OrderItemDto;
  showImage?: boolean; // shows the product photo on the left
  action?: ReactNode; // under the details, e.g. "Write a review"
};

//* Name, color, size and quantity on the left; price per item and line total on the right
export function OrderItemRow({
  item,
  showImage = false,
  action,
}: OrderItemRowProps) {
  const product = { productId: item.productId, color: item.itemColor };

  return (
    <div className={styles.row}>
      {showImage && (
        <ProductLink {...product} className={styles.photoLink}>
          <img
            src={getOrderItemImageUrl(item)}
            alt={item.itemName}
            className={styles.image}
          />
        </ProductLink>
      )}
      <div className={styles.info}>
        <Typography level="body-sm">
          <ProductLink {...product}>{item.itemName}</ProductLink>
        </Typography>
        <Typography level="body-xs">{formatOrderItemDetails(item)}</Typography>
        {action && <div className={styles.action}>{action}</div>}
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

import Typography from "@mui/joy/Typography";
import type { OrderItemDto } from "@/services/OrderService";
import { ProductLink } from "@/components/ProductLink";
import { formatMoreItems } from "@/lib/utils/orderHistory";
import styles from "./OrderBox.module.css";

type OrderTitleProps = {
  items: OrderItemDto[];
};

// "Chaos Tees and 2 more items"; only the product name is a link
export function OrderTitle({ items }: OrderTitleProps) {
  const [first, ...rest] = items;
  if (!first) return null;

  return (
    <Typography level="title-md" className={styles.title}>
      <ProductLink productId={first.productId} color={first.itemColor}>
        {first.itemName}
      </ProductLink>
      {formatMoreItems(rest.length)}
    </Typography>
  );
}

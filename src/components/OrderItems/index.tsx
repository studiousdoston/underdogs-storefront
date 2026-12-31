import type { ReactNode } from "react";
import Typography from "@mui/joy/Typography";
import type { OrderItemDto } from "@/services/OrderService";
import { OrderItemRow } from "../OrderItemRow";
import styles from "./OrderItems.module.css";

type OrderItemsProps = {
  items: OrderItemDto[];
  renderAction?: (item: OrderItemDto) => ReactNode; // under an item's details
};

// "Items" box with a photo row per item (Checkout and order details)
export function OrderItems({ items, renderAction }: OrderItemsProps) {
  return (
    <section className={styles.box}>
      <Typography level="title-lg" sx={{ mb: 2 }}>
        Items
      </Typography>
      {items.map((item) => (
        <OrderItemRow
          key={item._id}
          item={item}
          showImage
          action={renderAction?.(item)}
        />
      ))}
    </section>
  );
}

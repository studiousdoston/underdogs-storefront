import Typography from "@mui/joy/Typography";
import type { OrderItemDto } from "@/services/OrderService";
import { OrderItemRow } from "@/components/OrderItemRow";
import styles from "./CheckoutItems.module.css";

type CheckoutItemsProps = {
  items: OrderItemDto[];
};

export function CheckoutItems({ items }: CheckoutItemsProps) {
  return (
    <section className={styles.box}>
      <Typography level="title-lg" sx={{ mb: 2 }}>
        Items
      </Typography>
      {items.map((item) => (
        <OrderItemRow key={item._id} item={item} showImage />
      ))}
    </section>
  );
}

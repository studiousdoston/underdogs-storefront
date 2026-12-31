import Typography from "@mui/joy/Typography";
import type { OrderItemDto } from "@/services/OrderService";
import { ProductLink } from "@/components/ProductLink";
import { getOrderItemImageUrl } from "@/lib/utils/orderTotals";
import styles from "./OrderPhotos.module.css";

const MAX_PHOTOS = 3;

type OrderPhotosProps = {
  items: OrderItemDto[];
};

// The first 3 product photos, each a link to its product, then a "+N" tile for the other items
export function OrderPhotos({ items }: OrderPhotosProps) {
  const shown = items.slice(0, MAX_PHOTOS);
  const hiddenCount = items.length - shown.length;

  return (
    <div className={styles.photos}>
      {shown.map((item) => (
        <ProductLink
          key={item._id}
          productId={item.productId}
          color={item.itemColor}
          className={styles.tile}
        >
          <img
            src={getOrderItemImageUrl(item)}
            alt={item.itemName}
            className={styles.photo}
          />
        </ProductLink>
      ))}
      {hiddenCount > 0 && (
        <div className={`${styles.tile} ${styles.more}`}>
          <Typography level="title-sm">
            +{hiddenCount}
          </Typography>
        </div>
      )}
    </div>
  );
}

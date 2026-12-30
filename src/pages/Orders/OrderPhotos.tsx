import Typography from "@mui/joy/Typography";
import type { OrderItemDto } from "@/services/OrderService";
import { getOrderItemImageUrl } from "@/lib/utils/orderTotals";
import { READABLE_FONT } from "@/theme";
import styles from "./OrderPhotos.module.css";

const MAX_PHOTOS = 3;

type OrderPhotosProps = {
  items: OrderItemDto[];
};

// The first 3 product photos, then a "+N" tile for the other items
export function OrderPhotos({ items }: OrderPhotosProps) {
  const shown = items.slice(0, MAX_PHOTOS);
  const hiddenCount = items.length - shown.length;

  return (
    <div className={styles.photos}>
      {shown.map((item) => (
        <img
          key={item._id}
          src={getOrderItemImageUrl(item)}
          alt={item.itemName}
          className={styles.photo}
        />
      ))}
      {hiddenCount > 0 && (
        <div className={styles.more}>
          <Typography level="title-sm" sx={{ fontFamily: READABLE_FONT }}>
            +{hiddenCount}
          </Typography>
        </div>
      )}
    </div>
  );
}

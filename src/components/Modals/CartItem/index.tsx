import { X, Plus, Minus } from "lucide-react";
import Typography from "@mui/joy/Typography";
import IconButton from "@mui/joy/IconButton";
import type { ProductColor } from "@/lib/enums/product.enum";
import { Price } from "../../Price";
import { ProductLink } from "../../ProductLink";
import styles from "./CartItem.module.css";

type CartItemProps = {
  productId: string;
  color?: ProductColor;
  name: string;
  details: string; // color and size: "Black, M"
  price: number; // original price; Price applies the discount
  discount?: number;
  quantity?: number;
  imageUrl?: string;
  onIncrease?: () => void;
  onDecrease?: () => void;
  onRemove?: () => void;
  onOpenProduct?: () => void; // the photo or the name was clicked
};

export function CartItem({
  productId,
  color,
  name,
  details,
  price,
  discount = 0,
  quantity = 1,
  imageUrl = "https://placehold.co/100x120",
  onIncrease,
  onDecrease,
  onRemove,
  onOpenProduct,
}: CartItemProps) {
  const product = { productId, color, onClick: onOpenProduct };

  return (
    <div className={styles.item}>
      <ProductLink {...product} className={styles.photoLink}>
        <img
          src={imageUrl}
          alt={`${name}, ${details}`}
          className={styles.image}
        />
      </ProductLink>
      <div className={styles.details}>
        <Typography level="title-sm">
          <ProductLink {...product}>{name}</ProductLink>
        </Typography>
        <Typography level="body-sm">{details}</Typography>

        <div className={styles.qtyRow}>
          <IconButton
            variant="outlined"
            size="sm"
            className={styles.qtyBtn}
            onClick={onDecrease}
            disabled={quantity <= 1}
          >
            <Minus size={14} />
          </IconButton>
          <Typography level="body-sm" className={styles.qty}>
            {quantity}
          </Typography>
          <IconButton
            variant="outlined"
            size="sm"
            className={styles.qtyBtn}
            onClick={onIncrease}
          >
            <Plus size={14} />
          </IconButton>
        </div>

        <Price
          price={price}
          discount={discount}
          level="title-sm"
          className={styles.price}
        />
      </div>
      <IconButton
        variant="plain"
        size="sm"
        className={styles.remove}
        onClick={onRemove}
      >
        <X size={16} />
      </IconButton>
    </div>
  );
}

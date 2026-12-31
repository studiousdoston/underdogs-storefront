import Card from "@mui/joy/Card";
import AspectRatio from "@mui/joy/AspectRatio";
import Typography from "@mui/joy/Typography";
import type { ProductColor } from "@/lib/enums/product.enum";
import { Price } from "../Price";
import { ColorDots } from "./ColorDots";
import styles from "./ProductCard.module.css";

export type Product = {
  id: string | number;
  imageUrl?: string;
  name?: string;
  price?: number;
  discount?: number;
  rating?: number;
  soldCount?: number;
  colors?: ProductColor[];
};

export function ProductCard({
  imageUrl = "https://placehold.co/340x400",
  name = "Product Name",
  price = 0,
  discount = 0,
  rating = 5,
  soldCount = 0,
  colors = [],
}: Omit<Product, "id">) {
  return (
    // Joy's own --Card-padding beats the CSS module; reading it from
    // --product-card-padding lets ProductCardLink place the heart inside the photo
    <Card
      variant="plain"
      className={styles.card}
      sx={{ "--Card-padding": "var(--product-card-padding, 1rem)" }}
    >
      <div className={styles.media}>
        <AspectRatio ratio="3/4">
          <img src={imageUrl} alt={name} />
        </AspectRatio>
        {/* "-20%" badge over the image's top left corner */}
        {discount > 0 && <span className={styles.badge}>-{discount}%</span>}
      </div>

      <ColorDots colors={colors} />

      <Typography level="body-sm" className={styles.name}>
        {name}
      </Typography>

      <Price
        price={price}
        discount={discount}
        level="body-md"
        fontWeight="lg"
        className={styles.price}
      />

      <Typography level="body-xs" className={styles.rating}>
        {"★".repeat(rating)} ({soldCount === 0 ? 48 : soldCount})
      </Typography>
    </Card>
  );
}

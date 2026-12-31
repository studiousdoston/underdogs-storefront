import { ColorDot } from "@/components/ColorDot";
import type { ProductColor } from "@/lib/enums/product.enum";
import { getColorName } from "@/lib/utils/color";
import styles from "./ProductCard.module.css";

type ColorDotsProps = {
  colors: ProductColor[];
};

//* The colors of a product with more than one; screen readers get the names.
//* Else an empty row of the same height, so the names of all cards line up
export function ColorDots({ colors }: ColorDotsProps) {
  if (colors.length < 2) return <div className={styles.colors} />;

  return (
    <div
      className={styles.colors}
      role="img"
      aria-label={`Colors: ${colors.map(getColorName).join(", ")}`}
    >
      {colors.map((color) => (
        <ColorDot key={color} color={color} />
      ))}
    </div>
  );
}

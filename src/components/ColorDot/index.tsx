import type { ProductColor } from "@/lib/enums/product.enum";
import { PRODUCT_COLORS } from "@/lib/utils/color";
import styles from "./ColorDot.module.css";

type ColorDotProps = {
  color: ProductColor;
  size?: number; // px
};

// Only the picture of a color; the parent gives its name to screen readers
export function ColorDot({ color, size = 12 }: ColorDotProps) {
  return (
    <span
      aria-hidden="true"
      className={styles.dot}
      style={{ width: size, height: size, background: PRODUCT_COLORS[color].css }}
    />
  );
}

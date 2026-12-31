import Typography from "@mui/joy/Typography";
import { ColorDot } from "@/components/ColorDot";
import type { ProductColor } from "@/lib/enums/product.enum";
import { getColorName } from "@/lib/utils/color";
import styles from "./ColorSelector.module.css";

type ColorSelectorProps = {
  colors: ProductColor[];
  selected: ProductColor;
  onSelect: (color: ProductColor) => void;
};

//* "Color: Black" with one round button per color
export function ColorSelector({
  colors,
  selected,
  onSelect,
}: ColorSelectorProps) {
  return (
    <div className={styles.wrapper}>
      <Typography level="title-sm" sx={{ mb: 1 }}>
        Color: {getColorName(selected)}
      </Typography>
      <div className={styles.colors} role="group" aria-label="Color">
        {colors.map((color) => (
          <button
            key={color}
            type="button"
            className={`${styles.color} ${color === selected ? styles.colorActive : ""}`}
            aria-label={getColorName(color)}
            aria-pressed={color === selected}
            title={getColorName(color)}
            onClick={() => onSelect(color)}
          >
            <ColorDot color={color} size={28} />
          </button>
        ))}
      </div>
    </div>
  );
}

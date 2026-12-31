import type { ReactNode } from "react";
import Typography from "@mui/joy/Typography";
import type { SizeStock } from "@/lib/types/productColor";
import { getSizeStock } from "@/lib/types/product";
import { formatSize } from "@/lib/utils/size";
import { LowStockNote } from "./LowStockNote";
import styles from "./SizeSelector.module.css";

type SizeSelectorProps = {
  sizes: SizeStock[];
  selected: string | null;
  onSelect: (size: string) => void;
  action?: ReactNode; // on the right of the "Size:" line, e.g. the size guide
};

export function SizeSelector({
  sizes,
  selected,
  onSelect,
  action,
}: SizeSelectorProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <Typography level="title-sm">Size:</Typography>
        {action}
      </div>
      <div className={styles.sizes} role="group" aria-label="Size">
        {sizes.map(({ size, stock }) => (
          <button
            key={size}
            type="button"
            className={`${styles.size} ${selected === size ? styles.sizeActive : ""} ${stock <= 0 ? styles.sizeDisabled : ""}`}
            aria-label={`${formatSize(size)}${stock <= 0 ? ", sold out" : ""}`}
            aria-pressed={selected === size}
            disabled={stock <= 0}
            onClick={() => onSelect(size)}
          >
            {formatSize(size)}
          </button>
        ))}
      </div>
      <LowStockNote stock={getSizeStock(sizes, selected)} />
    </div>
  );
}

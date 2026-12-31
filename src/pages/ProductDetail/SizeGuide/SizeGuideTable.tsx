import type { SizeGuide } from "@/lib/types/sizeGuide";
import type { LengthUnit } from "@/lib/utils/sizeGuide";
import { SizeGuideTableRow } from "./SizeGuideTableRow";
import styles from "./SizeGuide.module.css";

type SizeGuideTableProps = {
  guide: SizeGuide;
  unit: LengthUnit;
  selectedSize: string | null;
};

// One row per size. A wide table scrolls sideways in its own box, which takes
// the focus so the arrow keys work too
export function SizeGuideTable({
  guide,
  unit,
  selectedSize,
}: SizeGuideTableProps) {
  return (
    <div
      className={styles.scroll}
      role="region"
      aria-label="Size table"
      tabIndex={0}
    >
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Size</th>
            {guide.measurements.map((name) => (
              <th key={name} scope="col">
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {guide.rows.map((row) => (
            <SizeGuideTableRow
              key={row.size}
              row={row}
              unit={unit}
              isSelected={row.size === selectedSize}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

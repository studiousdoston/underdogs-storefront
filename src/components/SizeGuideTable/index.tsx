import type { SizeTable } from "@/lib/types/sizeGuide";
import type { LengthUnit } from "@/lib/utils/sizeGuide";
import { SizeGuideTableRow } from "./SizeGuideTableRow";
import styles from "./SizeGuideTable.module.css";

type SizeGuideTableProps = {
  guide: SizeTable;
  unit: LengthUnit;
  selectedSize?: string | null;
  label?: string; // for screen readers, when a page has more than one table
};

// One row per size. A wide table scrolls sideways in its own box, which takes
// the focus so the arrow keys work too
export function SizeGuideTable({
  guide,
  unit,
  selectedSize = null,
  label = "Size table",
}: SizeGuideTableProps) {
  return (
    <div
      className={styles.scroll}
      role="region"
      aria-label={label}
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

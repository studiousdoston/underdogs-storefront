import type { SizeGuideRow } from "@/lib/types/sizeGuide";
import { formatMeasurement, type LengthUnit } from "@/lib/utils/sizeGuide";
import { formatSize } from "@/lib/utils/size";
import "@/css/globals.css";
import styles from "./SizeGuideTable.module.css";

type SizeGuideTableRowProps = {
  row: SizeGuideRow;
  unit: LengthUnit;
  isSelected: boolean;
};

// The chosen size has a background; screen readers hear "L, your size"
export function SizeGuideTableRow({
  row,
  unit,
  isSelected,
}: SizeGuideTableRowProps) {
  return (
    <tr className={isSelected ? styles.selected : undefined}>
      <th scope="row">
        {formatSize(row.size)}
        {isSelected && <span className="visuallyHidden">, your size</span>}
      </th>
      {row.values.map((value, index) => (
        <td key={index}>{formatMeasurement(value, unit)}</td>
      ))}
    </tr>
  );
}

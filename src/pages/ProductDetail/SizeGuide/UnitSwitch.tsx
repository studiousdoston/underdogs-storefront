import Button from "@mui/joy/Button";
import type { LengthUnit } from "@/lib/utils/sizeGuide";
import styles from "./SizeGuide.module.css";

const UNITS: LengthUnit[] = ["cm", "inches"];

type UnitSwitchProps = {
  value: LengthUnit;
  onChange: (unit: LengthUnit) => void;
};

// Two buttons; the chosen one is solid
export function UnitSwitch({ value, onChange }: UnitSwitchProps) {
  return (
    <div className={styles.units} role="group" aria-label="Unit">
      {UNITS.map((unit) => (
        <Button
          key={unit}
          size="sm"
          variant={unit === value ? "solid" : "outlined"}
          color="neutral"
          aria-pressed={unit === value}
          onClick={() => onChange(unit)}
        >
          {unit}
        </Button>
      ))}
    </div>
  );
}

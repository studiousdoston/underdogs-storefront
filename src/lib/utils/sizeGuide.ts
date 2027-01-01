export type LengthUnit = "cm" | "inches";

// The choices for FilterButtons
export const UNIT_OPTIONS: { value: LengthUnit; name: string }[] = [
  { value: "cm", name: "cm" },
  { value: "inches", name: "inches" },
];

const CM_PER_INCH = 2.54;
const EMPTY_CELL = "–";

// The only calculation: cm as the store entered them, inches with one decimal
export function formatMeasurement(cm: number | null, unit: LengthUnit): string {
  if (cm === null) return EMPTY_CELL;
  return unit === "cm" ? String(cm) : (cm / CM_PER_INCH).toFixed(1);
}

// Shoes are not laid flat to measure them
export function getMeasureNote(isForShoes: boolean, unit: LengthUnit): string {
  return isForShoes ? `In ${unit}` : `Measured flat, in ${unit}`;
}

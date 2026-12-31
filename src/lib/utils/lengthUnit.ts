import type { LengthUnit } from "./sizeGuide";

const STORAGE_KEY = "underdogs_size_unit";

// Keeps the choice until a reload when localStorage is blocked
let chosenUnit: LengthUnit | null = null;

function loadStoredUnit(): LengthUnit | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw === "cm" || raw === "inches" ? raw : null;
  } catch {
    return null;
  }
}

// The customer's own choice, else inches for US browsers and cm for the others
export function getLengthUnit(): LengthUnit {
  const defaultUnit = navigator.language === "en-US" ? "inches" : "cm";
  return chosenUnit ?? loadStoredUnit() ?? defaultUnit;
}

export function saveLengthUnit(unit: LengthUnit) {
  chosenUnit = unit;
  try {
    localStorage.setItem(STORAGE_KEY, unit);
  } catch {
    // Storage blocked or full: chosenUnit still has it
  }
}

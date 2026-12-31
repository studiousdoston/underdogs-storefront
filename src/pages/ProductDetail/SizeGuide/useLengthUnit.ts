import { useState } from "react";
import { getLengthUnit, saveLengthUnit } from "@/lib/utils/lengthUnit";
import type { LengthUnit } from "@/lib/utils/sizeGuide";

export function useLengthUnit() {
  const [unit, setUnit] = useState(getLengthUnit);

  function changeUnit(next: LengthUnit) {
    setUnit(next);
    saveLengthUnit(next);
  }

  return { unit, changeUnit };
}

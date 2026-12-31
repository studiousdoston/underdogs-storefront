import { useState } from "react";
import type { ProductColor } from "@/lib/enums/product.enum";
import {
  findProductColor,
  getSizeStock,
  type Product,
} from "@/lib/types/product";
import { useProductColor } from "./useProductColor";

// The chosen color and size. A size counts only while the color has it in stock
export function useProductChoice(product: Product) {
  const { entry, missingColor, setColor } = useProductColor(product);
  const [chosenSize, setChosenSize] = useState<string | null>(null);

  const sizes = entry?.variants ?? [];
  const selectedSize = getSizeStock(sizes, chosenSize) > 0 ? chosenSize : null;

  // Forgets a size the new color doesn't have, so it doesn't come back later
  function selectColor(color: ProductColor) {
    const newSizes = findProductColor(product, color)?.variants ?? [];
    if (getSizeStock(newSizes, chosenSize) <= 0) setChosenSize(null);
    setColor(color);
  }

  return {
    entry,
    missingColor,
    sizes,
    selectedSize,
    isSoldOut: sizes.every(({ stock }) => stock <= 0),
    selectColor,
    selectSize: setChosenSize,
  };
}

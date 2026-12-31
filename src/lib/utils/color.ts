import { ProductColor } from "@/lib/enums/product.enum";
import { formatSize } from "./size";

// The only list of color names and CSS colors; the same values as the backend's
// admin pages. css is a "background" value, so MULTI can be a mix
export const PRODUCT_COLORS: Record<
  ProductColor,
  { name: string; css: string }
> = {
  [ProductColor.BLACK]: { name: "Black", css: "#111111" },
  [ProductColor.WHITE]: { name: "White", css: "#ffffff" },
  [ProductColor.GREY]: { name: "Grey", css: "#8a8d93" },
  [ProductColor.NAVY]: { name: "Navy", css: "#1b2a56" },
  [ProductColor.BLUE]: { name: "Blue", css: "#2f6fed" },
  [ProductColor.GREEN]: { name: "Green", css: "#2e9e57" },
  [ProductColor.RED]: { name: "Red", css: "#d92b2b" },
  [ProductColor.BEIGE]: { name: "Beige", css: "#dcc9a3" },
  [ProductColor.BROWN]: { name: "Brown", css: "#7a4a2a" },
  [ProductColor.PINK]: { name: "Pink", css: "#f48fb8" },
  [ProductColor.PURPLE]: { name: "Purple", css: "#8347c9" },
  [ProductColor.YELLOW]: { name: "Yellow", css: "#f5cf2e" },
  [ProductColor.ORANGE]: { name: "Orange", css: "#f0832a" },
  [ProductColor.MULTI]: {
    name: "Multi",
    css: "conic-gradient(#d92b2b, #f5cf2e, #2e9e57, #2f6fed, #8347c9, #d92b2b)",
  },
};

export function getColorName(color: ProductColor): string {
  return PRODUCT_COLORS[color].name;
}

// "white" from an address -> WHITE; null when there is no such color
export function parseColor(raw: string | null): ProductColor | null {
  const value = raw?.toUpperCase();
  return Object.values(ProductColor).find((color) => color === value) ?? null;
}

// "Black, M"; only the size when there is no color (carts saved before colors)
export function formatColorAndSize(
  color: ProductColor | undefined,
  size: string,
): string {
  return color
    ? `${getColorName(color)}, ${formatSize(size)}`
    : formatSize(size);
}

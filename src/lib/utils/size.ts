import { ItemSize } from "@/lib/enums/order.enum";

// Size as customers read it: "ONE_SIZE" is "One size" everywhere; other sizes
// stay as they are ("L"), or read "Size L" with withLabel (order item rows)
export function formatSize(size: string, withLabel = false): string {
  if (size === ItemSize.ONE_SIZE) return "One size";
  return withLabel ? `Size ${size}` : size;
}

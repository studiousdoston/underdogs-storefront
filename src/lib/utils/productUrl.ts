import type { ProductColor } from "@/lib/enums/product.enum";

export const COLOR_PARAM = "color";

// "BLACK" -> "black", as it stands in the address
export function toColorParam(color: ProductColor): string {
  return color.toLowerCase();
}

// The only place that builds a product's address: /product/<id>?color=black
export function getProductUrl(productId: string, color?: ProductColor): string {
  const url = `/product/${productId}`;
  return color ? `${url}?${COLOR_PARAM}=${toColorParam(color)}` : url;
}

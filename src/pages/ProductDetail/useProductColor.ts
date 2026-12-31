import { useSearchParams } from "react-router-dom";
import type { ProductColor } from "@/lib/enums/product.enum";
import type { ColorEntry } from "@/lib/types/productColor";
import { findProductColor, type Product } from "@/lib/types/product";
import { parseColor } from "@/lib/utils/color";
import { COLOR_PARAM, toColorParam } from "@/lib/utils/productUrl";

// The color lives in the URL (?color=white), so refresh, Back and shared links
// keep it. No color or an unknown one is the first; undefined without colors
export function useProductColor(product: Product) {
  const [searchParams, setSearchParams] = useSearchParams();
  const asked = parseColor(searchParams.get(COLOR_PARAM));
  const entry: ColorEntry | undefined = findProductColor(product, asked);
  // A real color this product doesn't have (any more), e.g. from an old order
  const missingColor = asked && asked !== entry?.color ? asked : null;

  // replace: Back leaves the product instead of going through every color
  function setColor(color: ProductColor) {
    setSearchParams(
      (params) => {
        params.set(COLOR_PARAM, toColorParam(color));
        return params;
      },
      { replace: true },
    );
  }

  return { entry, missingColor, setColor };
}

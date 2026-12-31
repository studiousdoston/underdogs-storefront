import { useEffect, useState } from "react";
import type { SizeGuide } from "@/lib/types/sizeGuide";
import ProductService from "@/services/ProductService";

const productService = new ProductService();

// The answer of one request and the product it belongs to
type SizeGuideResult = {
  productId: string;
  guide: SizeGuide | null;
};

async function loadSizeGuide(productId: string): Promise<SizeGuideResult> {
  try {
    return { productId, guide: await productService.getSizeGuide(productId) };
  } catch {
    return { productId, guide: null }; // the page works without a size guide
  }
}

// null while loading, without a table and after an error. Never the table of
// another product: late answers are ignored and the product id is compared
export function useSizeGuide(productId: string): SizeGuide | null {
  const [result, setResult] = useState<SizeGuideResult | null>(null);

  useEffect(() => {
    let current = true;
    loadSizeGuide(productId).then((answer) => {
      if (current) setResult(answer);
    });
    return () => {
      current = false;
    };
  }, [productId]);

  return result?.productId === productId ? result.guide : null;
}

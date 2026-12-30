import type { Product } from "@/components/ProductCard/index";
import {
  getProductDiscount,
  getProductImages,
  getProductName,
  getProductPrice,
  getProductSoldNum,
  type Product as StoreProduct,
} from "@/lib/types/product";

const BACKEND_URL = import.meta.env.VITE_SERVER_API as string;
export function normalizeProduct(rawItem: any): Product {
  const isCloth = "clothName" in rawItem;

  const rawImage = isCloth
    ? rawItem.clothImages?.[0]
    : rawItem.accessoryImages?.[0];

  const imageUrl = rawImage
    ? rawImage.startsWith("http")
      ? rawImage
      : `${BACKEND_URL}/${rawImage}`
    : "https://placehold.co/340x400";

  return {
    id: rawItem._id,
    name: isCloth ? rawItem.clothName : rawItem.accessoryName,
    price: isCloth ? rawItem.clothPrice : rawItem.accessoryPrice,
    discount: (isCloth ? rawItem.clothDiscount : rawItem.accessoryDiscount) ?? 0,
    soldCount: isCloth ? rawItem.clothSoldNum : rawItem.accessorySoldNum,
    imageUrl,
    rating: 5,
  };
}

// Card shape from a typed backend product, read with the getters
export function toCardProduct(product: StoreProduct): Product {
  return {
    id: product._id,
    imageUrl: getProductImages(product)[0],
    name: getProductName(product),
    price: getProductPrice(product),
    discount: getProductDiscount(product),
    soldCount: getProductSoldNum(product),
  };
}

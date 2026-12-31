import type { Product } from "@/components/ProductCard/index";
import {
  getProductColors,
  getProductDiscount,
  getProductImage,
  getProductName,
  getProductPrice,
  getProductRating,
  getProductReviewCount,
  type Product as StoreProduct,
} from "@/lib/types/product";

// Card shape from a typed backend product, read with the getters
export function toCardProduct(product: StoreProduct): Product {
  return {
    id: product._id,
    imageUrl: getProductImage(product),
    name: getProductName(product),
    price: getProductPrice(product),
    discount: getProductDiscount(product),
    rating: getProductRating(product),
    reviewCount: getProductReviewCount(product),
    colors: getProductColors(product).map(({ color }) => color),
  };
}

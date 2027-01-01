import type { Cloth } from "./clothes";
import type { Accessory } from "./accessories";
import { AccessoryCategory, AccessoryStatus } from "../enums/accessories.enum";
import { ClothStatus } from "../enums/clothes.enum";
import type { ProductColor } from "../enums/product.enum";
import type { ColorEntry, SizeStock } from "./productColor";

export type Product = Cloth | Accessory;
const BACKEND_URL = import.meta.env.VITE_SERVER_API as string;

export function isCloth(product: Product): product is Cloth {
  return "clothCategory" in product;
}

// Clothes have no such category
export function isShoesCategory(category: string): boolean {
  return category === AccessoryCategory.SHOES;
}

export function isShoes(product: Product): boolean {
  return !isCloth(product) && isShoesCategory(product.accessoryCategory);
}

// The backend still sends a deleted product when it is asked for by id
export function isProductDeleted(product: Product): boolean {
  return isCloth(product)
    ? product.clothStatus === ClothStatus.DELETED
    : product.accessoryStatus === AccessoryStatus.DELETED;
}

// The list page of this kind of product
export function getShopUrl(product: Product): string {
  return isCloth(product) ? "/clothes" : "/accessories";
}

export function getProductName(product: Product): string {
  return isCloth(product) ? product.clothName : product.accessoryName;
}

export function getProductPrice(product: Product): number {
  return isCloth(product) ? product.clothPrice : product.accessoryPrice;
}

//* DISCOUNT
export function getProductDiscount(product: Product): number {
  return (
    (isCloth(product) ? product.clothDiscount : product.accessoryDiscount) ?? 0
  );
}

// Same 2-decimal rounding as the backend's src/libs/utils/price.ts
export function getDiscountedPrice(price: number, discount: number): number {
  return (
    Math.round(((price * (100 - discount)) / 100 + Number.EPSILON) * 100) / 100
  );
}

export function getProductFinalPrice(product: Product): number {
  return getDiscountedPrice(
    getProductPrice(product),
    getProductDiscount(product),
  );
}

export function getProductDescription(product: Product): string {
  return isCloth(product)
    ? product.clothDescription
    : product.accessoryDescription;
}

export function resolveImageUrl(raw?: string): string {
  if (!raw) return "https://placehold.co/460x575";
  return raw.startsWith("http") ? raw : `${BACKEND_URL}/${raw}`;
}

//* COLORS (photos, sizes and stock are read only from here)
export function getProductColors(product: Product): ColorEntry[] {
  return (
    (isCloth(product) ? product.clothColors : product.accessoryColors) ?? []
  );
}

// A color the product doesn't have is the first one; undefined only for a
// product without colors
export function findProductColor(
  product: Product,
  color: ProductColor | null,
): ColorEntry | undefined {
  const colors = getProductColors(product);
  return (
    colors.find((entry) => entry.color === color) ?? colors[0]
  );
}

// Full URLs; the placeholder when there are no photos, so never empty
export function getColorImages(entry: ColorEntry | undefined): string[] {
  return entry?.images.length
    ? entry.images.map(resolveImageUrl)
    : [resolveImageUrl(undefined)];
}

// The photo for cards and search results: the first one of the first color
export function getProductImage(product: Product): string {
  return getColorImages(getProductColors(product)[0])[0];
}

// 0 for a size that is missing or not chosen yet
export function getSizeStock(sizes: SizeStock[], size: string | null): number {
  return sizes.find((variant) => variant.size === size)?.stock ?? 0;
}

//* REVIEWS (0 without reviews and when the backend didn't send the fields)
export function getProductRating(product: Product): number {
  return (
    (isCloth(product) ? product.clothRating : product.accessoryRating) ?? 0
  );
}

export function getProductReviewCount(product: Product): number {
  return (
    (isCloth(product)
      ? product.clothReviewCount
      : product.accessoryReviewCount) ?? 0
  );
}

import type { CartLineItem } from "@/features/cart/cartSlice";
import { ItemType, type ItemSize } from "@/lib/enums/order.enum";
import type { ColorEntry } from "@/lib/types/productColor";
import {
  getColorImages,
  getProductColors,
  getProductDiscount,
  getProductFinalPrice,
  getProductName,
  getProductPrice,
  isCloth,
  type Product,
} from "@/lib/types/product";

// What makes a cart item its own line
export type CartItemKey = Pick<
  CartLineItem,
  "productId" | "itemColor" | "itemSize"
>;

export function isSameItem(a: CartItemKey, b: CartItemKey): boolean {
  return (
    a.productId === b.productId &&
    a.itemColor === b.itemColor &&
    a.itemSize === b.itemSize
  );
}

export function createCartItem(
  product: Product,
  entry: ColorEntry,
  size: string,
): CartLineItem {
  return {
    productId: product._id,
    itemType: isCloth(product) ? ItemType.CLOTH : ItemType.ACCESSORY,
    itemColor: entry.color,
    itemSize: size as ItemSize,
    itemQuantity: 1,
    itemName: getProductName(product),
    itemPrice: getProductFinalPrice(product), // discounted, matches backend total
    itemOriginalPrice: getProductPrice(product),
    itemDiscount: getProductDiscount(product),
    imageUrl: getColorImages(entry)[0],
  };
}

// Items saved before colors existed get the product's first (or only) color
export function addMissingColor(item: CartLineItem, product: Product) {
  if (item.itemColor) return;
  const entry = getProductColors(product).at(0);
  if (!entry) return;
  item.itemColor = entry.color;
  item.imageUrl = getColorImages(entry)[0];
}

// An item that just got its color may equal another one: add up the quantities
export function mergeSameItems(items: CartLineItem[]): CartLineItem[] {
  const merged: CartLineItem[] = [];
  for (const item of items) {
    const existing = merged.find((other) => isSameItem(other, item));
    if (existing) existing.itemQuantity += item.itemQuantity;
    else merged.push(item);
  }
  return merged;
}

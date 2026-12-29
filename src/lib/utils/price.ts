// Same 2-decimal rounding as the backend's src/libs/utils/price.ts
export function roundPrice(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

// Discount line: original products total minus the total actually charged
export function getDiscountAmount(
  products: number,
  productsAfterDiscount: number,
): number {
  return roundPrice(products - productsAfterDiscount);
}

// products - discount + shipping, which is productsAfterDiscount + shipping
export function getTotalToPay(
  productsAfterDiscount: number,
  shipping: number,
): number {
  return roundPrice(productsAfterDiscount + shipping);
}

// "$12.50" style text for any money amount
export function formatMoney(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

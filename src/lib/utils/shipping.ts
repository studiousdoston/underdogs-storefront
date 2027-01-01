import type { ShippingSettings } from "@/lib/types/setting";
import { DEFAULT_COUNTRY, isKorea } from "@/lib/utils/country";
import { formatMoney, roundPrice } from "@/lib/utils/price";

// The only fee rule, same as the backend's getShippingFee.
// Korea: free from freeShippingFrom; every other country: always shippingFeeAbroad
export function getShippingFee(
  country: string | undefined, // missing means Korea
  productsTotal: number, // after discounts
  settings: ShippingSettings,
): number {
  if (!isKorea(country ?? DEFAULT_COUNTRY)) return settings.shippingFeeAbroad;
  return productsTotal >= settings.freeShippingFrom ? 0 : settings.shippingFee;
}

// Only for a decided fee: 0 on an unpaid order does not mean free
export function formatShippingFee(fee: number): string {
  return fee === 0 ? "Free" : formatMoney(fee);
}

// "$4.00, free from $70.00", or "Free" when nobody in Korea pays shipping
export function formatKoreanShipping(settings: ShippingSettings): string {
  if (isKoreaAlwaysFree(settings)) return formatShippingFee(0);
  const freeFrom = formatMoney(settings.freeShippingFrom);
  return `${formatShippingFee(settings.shippingFee)}, free from ${freeFrom}`;
}

// How much more the customer must add for free shipping in Korea (0 when reached)
export function getAmountToFreeShipping(
  productsTotal: number,
  settings: ShippingSettings,
): number {
  return roundPrice(Math.max(0, settings.freeShippingFrom - productsTotal));
}

// True when nobody in Korea ever pays shipping, so the note is pointless
export function isKoreaAlwaysFree(settings: ShippingSettings): boolean {
  return settings.shippingFee <= 0 || settings.freeShippingFrom <= 0;
}

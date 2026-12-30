// Store shipping rules, from GET /settings/shipping
export interface ShippingSettings {
  shippingFee: number; // in Korea
  shippingFeeAbroad: number;
  freeShippingFrom: number; // products total; only for Korea
}

// export const ClothType = {
//   SHIRTS: "SHIRTS",
//   SLEEVES: "SLEEVES",
//   TANKS: "TANKS",
//   SHORTS: "SHORTS",
//   PANTS: "PANTS",
//   JOGGERS: "JOGGERS",
//   HOODIES: "HOODIES",
//   JACKETS: "JACKETS",
//   COMPRESSIONS: "COMPRESSIONS",
//   OTHERS: "OTHERS",
// } as const;

export enum ClothStatus {
  ACTIVE = "ACTIVE",
  DELETED = "DELETED",
}

export enum ClothSize {
  ONE_SIZE = "ONE_SIZE",
  XS = "XS",
  S = "S",
  M = "M",
  L = "L",
  XL = "XL",
  XXL = "XXL",
}

export enum ClothCategory {
  SHIRTS = "SHIRTS",
  SLEEVES = "SLEEVES",
  TANKS = "TANKS",
  SHORTS = "SHORTS",
  PANTS = "PANTS",
  JOGGERS = "JOGGERS",
  LEGGINGS = "LEGGINGS",
  SPORTS_BRAS = "SPORTS_BRAS",
  HOODIES = "HOODIES",
  JACKETS = "JACKETS",
  COMPRESSIONS = "COMPRESSIONS",
  OTHERS = "OTHERS",
}
export interface ClothVariant {
  size: ClothSize;
  stock: number;
}

//export type ClothType = (typeof ClothType)[keyof typeof ClothType];

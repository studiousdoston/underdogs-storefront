import type {
  ClothCategory,
  ClothStatus,
  ClothVariant,
} from "../enums/clothes.enum";
import type { ColorEntry } from "./productColor";

export type Cloth = {
  _id: string;
  clothStatus: ClothStatus;
  clothName: string;
  clothPrice: number;
  clothDiscount?: number; // percent off, e.g. 20 = -20%
  clothCategory: ClothCategory;
  clothDescription: string;
  clothColors?: ColorEntry<ClothVariant>[]; // missing on products without colors yet
  clothRating?: number; // average of the reviews, one decimal; 0 without reviews
  clothReviewCount?: number;
  createdAt: string;
};

export type GetClothesParams = {
  sort?: "price_asc" | "price_desc" | "newest" | "popular";
  category?: string;
  page?: number;
  limit?: number;
};

export type GetClothesResponse = {
  data: Cloth[];
  total: number;
};

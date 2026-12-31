import {
  AccessoryCategory,
  AccessorySize,
  AccessoryStatus,
} from "../enums/accessories.enum";
import type { ColorEntry } from "./productColor";

export interface Accessory {
  _id: string;
  collabId?: string;
  accessoryStatus: AccessoryStatus;
  accessoryName: string;
  accessoryPrice: number;
  accessoryDiscount?: number; // percent off, e.g. 20 = -20%
  accessoryCategory: AccessoryCategory;
  accessoryColors?: ColorEntry<AccessoryVariant>[]; // missing on products without colors yet
  accessoryDescription: string;
  accessoryRating?: number; // average of the reviews, one decimal; 0 without reviews
  accessoryReviewCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface AccessoryVariant {
  size: AccessorySize;
  stock: number;
}

export type GetAccessoriesParams = {
  sort?: "price_asc" | "price_desc" | "newest" | "popular";
  category?: string;
  page?: number;
  limit?: number;
};

export type GetAccessoriesResponse = {
  data: Accessory[];
  total: number;
};

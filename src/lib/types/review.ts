import type { ItemSize } from "@/lib/enums/order.enum";
import type { ProductColor } from "@/lib/enums/product.enum";

export type ReviewedProduct = {
  _id: string;
  productType: "CLOTH" | "ACCESSORY";
  name: string;
  image: string | null; // photo of the bought color, else of the first color
};

export type ReviewReply = { text: string; repliedAt: string };

export type OwnReview = {
  _id: string;
  productId: string;
  reviewRating: number; // 1 to 5
  reviewText?: string;
  reviewPhotos: string[]; // paths, like "uploads/reviews/x.jpg"
  reviewHeight?: number; // cm
  reviewWeight?: number; // kg
  reviewColor?: ProductColor; // missing if the order is from before the colors
  reviewSize: ItemSize;
  isHidden: boolean; // hidden by the store
  reviewReply?: ReviewReply;
  createdAt: string;
};

// A review as everybody sees it on the product page
export type PublicReview = Omit<OwnReview, "productId" | "isHidden"> & {
  memberNick: string; // "Former customer" after the account was deleted
};

export type ReviewSummary = {
  average: number; // one decimal, 0 without reviews
  count: number;
  stars: Record<1 | 2 | 3 | 4 | 5, number>; // reviews per number of stars
};

// GET /product/:id/reviews. total follows the photo filter; the summary is
// always about all reviews
export type ProductReviewPage = {
  data: PublicReview[]; // newest first
  total: number;
  summary: ReviewSummary;
};

export type MyReview = OwnReview & {
  product: ReviewedProduct | null; // null: the store no longer has the product
};

// Each delivered product without a review, once, with its newest order item
export type ProductToReview = {
  orderItemId: string;
  itemColor?: ProductColor;
  itemSize: ItemSize;
  order: { _id: string; date: string }; // when it was paid, ISO date
  product: ReviewedProduct;
};

// GET /member/reviews
export type MyReviews = {
  reviews: MyReview[]; // newest first, hidden ones too
  toReview: ProductToReview[];
};

// A saved photo (its path) or a new file
export type ReviewPhoto = string | File;

// What a customer sends; a missing text, height or weight is removed
export type ReviewInput = {
  rating: number;
  text?: string;
  height?: number;
  weight?: number;
  photos: ReviewPhoto[]; // always all of them
};

export type ReviewFormValues = {
  rating: number | null; // null until chosen
  text: string;
  photos: ReviewPhoto[];
  height: string;
  weight: string;
};

// What the review page is about: a new review of an order item, or an existing one
export type ReviewSubject = {
  product: {
    productId: string;
    name: string;
    image?: string;
    color?: ProductColor;
    size: ItemSize;
  };
} & (
  | { orderItemId: string; review?: undefined }
  | { orderItemId?: undefined; review: MyReview }
);

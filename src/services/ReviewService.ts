import axios from "axios";
import type {
  MyReviews,
  OwnReview,
  ProductReviewPage,
  ReviewInput,
} from "@/lib/types/review";

const serverApi = import.meta.env.VITE_SERVER_API as string;

// Multipart: the fields as JSON in "review", new files in "photos". In the JSON
// "new:0" stands for the first file, a saved photo for itself
function toReviewBody(input: ReviewInput, orderItemId?: string): FormData {
  const files: File[] = [];
  const photos = input.photos.map((photo) =>
    typeof photo === "string" ? photo : `new:${files.push(photo) - 1}`,
  );

  const body = new FormData();
  body.append("review", JSON.stringify({ ...input, photos, orderItemId }));
  files.forEach((file) => body.append("photos", file));
  return body;
}

class ReviewService {
  private readonly path: string;

  constructor() {
    this.path = `${serverApi}/member/reviews`;
  }

  //! ------- getProductReviews -------
  // One page (10) of the reviews everybody sees
  public async getProductReviews(
    productId: string,
    page: number,
    onlyWithPhotos: boolean,
  ): Promise<ProductReviewPage> {
    try {
      const url = `${serverApi}/product/${productId}/reviews`;
      const result = await axios.get(url, {
        params: { page, photos: onlyWithPhotos || undefined },
        withCredentials: true,
      });
      return result.data;
    } catch (err) {
      console.log("ERROR, getProductReviews:", err);
      throw err;
    }
  }

  //! ------- getMyReviews -------
  public async getMyReviews(): Promise<MyReviews> {
    try {
      const result = await axios.get(this.path, { withCredentials: true });
      return result.data.data;
    } catch (err) {
      console.log("ERROR, getMyReviews:", err);
      throw err;
    }
  }

  //! ------- createReview -------
  public async createReview(
    orderItemId: string,
    input: ReviewInput,
  ): Promise<OwnReview> {
    try {
      const body = toReviewBody(input, orderItemId);
      const result = await axios.post(this.path, body, {
        withCredentials: true,
      });
      return result.data.data;
    } catch (err) {
      console.log("ERROR, createReview:", err);
      throw err;
    }
  }

  //! ------- updateReview -------
  // Replaces the whole review
  public async updateReview(
    reviewId: string,
    input: ReviewInput,
  ): Promise<OwnReview> {
    try {
      const url = `${this.path}/${reviewId}`;
      const result = await axios.put(url, toReviewBody(input), {
        withCredentials: true,
      });
      return result.data.data;
    } catch (err) {
      console.log("ERROR, updateReview:", err);
      throw err;
    }
  }

  //! ------- deleteReview -------
  public async deleteReview(reviewId: string): Promise<void> {
    try {
      const url = `${this.path}/${reviewId}`;
      await axios.delete(url, { withCredentials: true });
    } catch (err) {
      console.log("ERROR, deleteReview:", err);
      throw err;
    }
  }
}

export default ReviewService;

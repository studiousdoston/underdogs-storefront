import axios from "axios";
import type { ProductPage } from "@/lib/types/catalog";

const serverApi = import.meta.env.VITE_SERVER_API as string;

// PUT and DELETE /member/likes/:productId answer with this as { data }
export type LikeResult = {
  productId: string;
  liked: boolean;
};

class LikeService {
  private readonly path: string;

  constructor() {
    this.path = `${serverApi}/member/likes`;
  }

  //! ------- getLikedIds -------
  public async getLikedIds(): Promise<string[]> {
    try {
      const url = `${this.path}/ids`;
      const result = await axios.get(url, { withCredentials: true });
      return result.data.data;
    } catch (err) {
      console.log("ERROR, getLikedIds:", err);
      throw err;
    }
  }

  //! ------- getLikedProducts -------
  // Full products (clothes and accessories), newest like first
  public async getLikedProducts(
    page: number,
    limit: number,
  ): Promise<ProductPage> {
    try {
      const result = await axios.get(this.path, {
        params: { page, limit },
        withCredentials: true,
      });
      return result.data;
    } catch (err) {
      console.log("ERROR, getLikedProducts:", err);
      throw err;
    }
  }

  //! ------- like -------
  public async like(productId: string): Promise<LikeResult> {
    try {
      const url = `${this.path}/${productId}`;
      const result = await axios.put(url, {}, { withCredentials: true });
      return result.data.data;
    } catch (err) {
      console.log("ERROR, like:", err);
      throw err;
    }
  }

  //! ------- unlike -------
  public async unlike(productId: string): Promise<LikeResult> {
    try {
      const url = `${this.path}/${productId}`;
      const result = await axios.delete(url, { withCredentials: true });
      return result.data.data;
    } catch (err) {
      console.log("ERROR, unlike:", err);
      throw err;
    }
  }
}

export default LikeService;

import axios from "axios";
import type {
  GetClothesParams,
  GetClothesResponse,
} from "../lib/types/clothes";
import type {
  GetAccessoriesParams,
  GetAccessoriesResponse,
} from "@/lib/types/accessories";
import type { Product } from "@/lib/types/product";
import type { SizeGuide } from "@/lib/types/sizeGuide";

const serverApi = import.meta.env.VITE_SERVER_API as string;

class ProductService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  //! ------- getClothes -------
  public async getClothes(
    params: GetClothesParams,
  ): Promise<GetClothesResponse> {
    try {
      const url = `${this.path}/product/clothes`;
      const result = await axios.get(url, { params, withCredentials: true });
      return result.data;
    } catch (err) {
      console.log("ERROR, getClothes:", err);
      throw err;
    }
  }

  //! ------- getAccessories -------
  public async getAccessories(
    params: GetAccessoriesParams,
  ): Promise<GetAccessoriesResponse> {
    try {
      const url = `${this.path}/product/accessories`;
      const result = await axios.get(url, { params, withCredentials: true });
      return result.data;
    } catch (err) {
      console.log("ERROR, getAccessories:", err);
      throw err;
    }
  }

  


  //! ------- searchProducts -------
  public async searchProducts(query: string, limit = 6): Promise<Product[]> {
    try {
      const url = `${this.path}/product/search`;
      const result = await axios.get(url, {
        params: { q: query, limit },
        withCredentials: true,
      });
      return result.data.data;
    } catch (err) {
      console.log("ERROR, searchProducts:", err);
      throw err;
    }
  }

  //! ------- getProductById -------
  public async getProductById(id: string): Promise<Product> {
    try {
      const url = `${this.path}/product/${id}`;
      const result = await axios.get(url, { withCredentials: true });
      return result.data.data;
    } catch (err) {
      console.log("ERROR, getProductById:", err);
      throw err;
    }
  }

  //! ------- getSizeGuide -------
  // null: there is no table for this product
  public async getSizeGuide(id: string): Promise<SizeGuide | null> {
    try {
      const url = `${this.path}/product/${id}/size-guide`;
      const result = await axios.get(url, { withCredentials: true });
      return result.data.data;
    } catch (err) {
      console.log("ERROR, getSizeGuide:", err);
      throw err;
    }
  }

  //! ------- getRelatedProducts -------
  public async getRelatedProducts(id: string, limit = 4): Promise<Product[]> {
    try {
      const url = `${this.path}/product/${id}/related`;
      const result = await axios.get(url, {
        params: { limit },
        withCredentials: true,
      });
      return result.data.data;
    } catch (err) {
      console.log("ERROR, getRelatedProducts:", err);
      throw err;
    }
  }

  //! ------- getProductsByCollab -------
  public async getProductsByCollab(collabSlug: string): Promise<Product[]> {
    try {
      const url = `${this.path}/product/collections/${collabSlug}`;
      const result = await axios.get(url, { withCredentials: true });
      return result.data.data;
    } catch (err) {
      console.log("ERROR, getProductsByCollab:", err);
      throw err;
    }
  }
}

export default ProductService;

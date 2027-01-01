import axios from "axios";
import type {
  CatalogParams,
  CatalogType,
  ProductPage,
} from "@/lib/types/catalog";
import type { Menu } from "@/lib/types/menu";
import type { Product } from "@/lib/types/product";
import type { SizeGuide } from "@/lib/types/sizeGuide";

const serverApi = import.meta.env.VITE_SERVER_API as string;

class ProductService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  //! ------- getCatalogPage -------
  public async getCatalogPage(
    type: CatalogType,
    params: CatalogParams,
  ): Promise<ProductPage> {
    try {
      const url = `${this.path}/product/${type}`;
      const result = await axios.get(url, { params, withCredentials: true });
      return result.data;
    } catch (err) {
      console.log("ERROR, getCatalogPage:", err);
      throw err;
    }
  }

  //! ------- getMenu -------
  // What each part of the shop has: categories with products, sale, one photo
  public async getMenu(): Promise<Menu> {
    try {
      const url = `${this.path}/product/menu`;
      const result = await axios.get(url, { withCredentials: true });
      return result.data.data;
    } catch (err) {
      console.log("ERROR, getMenu:", err);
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

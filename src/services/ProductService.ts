import axios from "axios";
import type {
  CatalogParams,
  CatalogType,
  Person,
  ProductPage,
} from "@/lib/types/catalog";
import type { Collab } from "@/lib/types/collab";
import type { Menu } from "@/lib/types/menu";
import type { Product } from "@/lib/types/product";
import type { CategorySizeGuide, SizeGuide } from "@/lib/types/sizeGuide";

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

  //! ------- getBestSellers -------
  // Clothes and accessories; without a person for everyone
  public async getBestSellers(person?: Person, limit = 8): Promise<Product[]> {
    try {
      const url = `${this.path}/product/best-sellers`;
      const params = { for: person, limit };
      const result = await axios.get(url, { params, withCredentials: true });
      return result.data.data;
    } catch (err) {
      console.log("ERROR, getBestSellers:", err);
      throw err;
    }
  }

  //! ------- getNewDrops -------
  public async getNewDrops(person?: Person, limit = 8): Promise<Product[]> {
    try {
      const url = `${this.path}/product/new-drops`;
      const params = { for: person, limit };
      const result = await axios.get(url, { params, withCredentials: true });
      return result.data.data;
    } catch (err) {
      console.log("ERROR, getNewDrops:", err);
      throw err;
    }
  }

  //! ------- getCollabs -------
  public async getCollabs(limit = 8): Promise<Collab[]> {
    try {
      const url = `${this.path}/product/collections`;
      const params = { limit };
      const result = await axios.get(url, { params, withCredentials: true });
      return result.data.data;
    } catch (err) {
      console.log("ERROR, getCollabs:", err);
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

  //! ------- getSizeGuides -------
  // The tables of all categories, already in the right order
  public async getSizeGuides(): Promise<CategorySizeGuide[]> {
    try {
      const url = `${this.path}/product/size-guides`;
      const result = await axios.get(url, { withCredentials: true });
      return result.data.data;
    } catch (err) {
      console.log("ERROR, getSizeGuides:", err);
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

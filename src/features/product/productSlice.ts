import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import ProductService from "../../services/ProductService";
import { isProductDeleted, type Product } from "../../lib/types/product";
import { isNotFoundError } from "@/lib/utils/apiError";

const productService = new ProductService();

//* FETCH PRODUCT
export type ProductLoadError = "NOT_FOUND" | "FAILED"; // NOT_FOUND: also deleted

export const fetchProductById = createAsyncThunk<
  Product,
  string,
  { rejectValue: ProductLoadError }
>("product/fetchById", async (id, { rejectWithValue }) => {
  try {
    const product = await productService.getProductById(id);
    return isProductDeleted(product) ? rejectWithValue("NOT_FOUND") : product;
  } catch (err) {
    return rejectWithValue(isNotFoundError(err) ? "NOT_FOUND" : "FAILED");
  }
});

//* FETCH RELATED
export const fetchRelatedProducts = createAsyncThunk(
  "product/fetchRelated",
  async ({ id, limit }: { id: string; limit?: number }) => {
    return await productService.getRelatedProducts(id, limit);
  },
);

type ProductState = {
  current: Product | null;
  related: Product[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: ProductLoadError | null;
};

const initialState: ProductState = {
  current: null,
  related: [],
  status: "idle",
  error: null,
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    resetProduct: (state) => {
      state.current = null;
      state.related = [];
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductById.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.current = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? "FAILED";
      })
      .addCase(fetchRelatedProducts.fulfilled, (state, action) => {
        state.related = action.payload;
      });
  },
});

export const { resetProduct } = productSlice.actions;
export default productSlice.reducer;

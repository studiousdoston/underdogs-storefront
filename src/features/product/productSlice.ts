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
  currentId: string | null; // the product that was asked for
  // Only the latest requests may set current, error and related
  currentRequestId: string | null;
  relatedRequestId: string | null;
  related: Product[];
  relatedStatus: "idle" | "loading" | "succeeded" | "failed";
  status: "idle" | "loading" | "succeeded" | "failed";
  error: ProductLoadError | null;
};

const initialState: ProductState = {
  current: null,
  currentId: null,
  currentRequestId: null,
  relatedRequestId: null,
  related: [],
  relatedStatus: "idle",
  status: "idle",
  error: null,
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    // Answers that are still on their way are ignored afterwards
    resetProduct: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductById.pending, (state, action) => {
        state.current = null;
        state.currentId = action.meta.arg;
        state.currentRequestId = action.meta.requestId;
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        if (action.meta.requestId !== state.currentRequestId) return;
        state.status = "succeeded";
        state.current = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        if (action.meta.requestId !== state.currentRequestId) return;
        state.status = "failed";
        state.error = action.payload ?? "FAILED";
      })
      .addCase(fetchRelatedProducts.pending, (state, action) => {
        state.related = [];
        state.relatedRequestId = action.meta.requestId;
        state.relatedStatus = "loading";
      })
      .addCase(fetchRelatedProducts.fulfilled, (state, action) => {
        if (action.meta.requestId !== state.relatedRequestId) return;
        state.relatedStatus = "succeeded";
        state.related = action.payload;
      })
      .addCase(fetchRelatedProducts.rejected, (state, action) => {
        if (action.meta.requestId !== state.relatedRequestId) return;
        state.relatedStatus = "failed";
      });
  },
});

export const { resetProduct } = productSlice.actions;
export default productSlice.reducer;

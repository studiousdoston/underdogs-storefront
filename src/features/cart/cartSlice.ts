import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { isAxiosError } from "axios";
import CartService from "../../services/CartService";
import ProductService from "@/services/ProductService";
import SettingService from "@/services/SettingService";
import {
  getProductDiscount,
  getProductFinalPrice,
  getProductName,
  getProductPrice,
  type Product,
} from "@/lib/types/product";
import { isSessionError } from "@/lib/utils/sessionErrors";
import { isCustomerLeaving } from "@/features/auth/memberSlice";
import type { ShippingSettings } from "@/lib/types/setting";
import { ItemSize, ItemType } from "../../lib/enums/order.enum";
import type { RootState } from "../../store"; // adjust path to your store types

const cartService = new CartService();
const productService = new ProductService();
const settingService = new SettingService();
const STORAGE_KEY = "underdogs_cart";

export type CartLineItem = {
  productId: string;
  itemType: ItemType;
  itemSize: ItemSize;
  itemQuantity: number;
  itemName: string;
  itemPrice: number; // final price after discount
  itemOriginalPrice?: number; // missing on items saved before discounts existed
  itemDiscount?: number;
  imageUrl: string;
};

//* loadCartFromStorage
function loadCartFromStorage(): CartLineItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCartToStorage(items: CartLineItem[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // storage unavailable/full — cart just won't persist this session
  }
}

//* CHECKOUT
export const checkout = createAsyncThunk<
  Awaited<ReturnType<CartService["createOrderBulk"]>>,
  void,
  { rejectValue: string | null } // null: the error is already shown elsewhere
>("cart/checkout", async (_, { getState, rejectWithValue }) => {
  const state = getState() as RootState;
  const items = state.cart.items.map((i) => ({
    productId: i.productId,
    itemType: i.itemType,
    itemSize: i.itemSize,
    itemQuantity: i.itemQuantity,
  }));
  try {
    return await cartService.createOrderBulk(items);
  } catch (err) {
    if (isSessionError(err)) return rejectWithValue(null);
    // Reject with the backend's message so the cart can show why checkout failed
    if (isAxiosError(err) && err.response) {
      return rejectWithValue(err.response.data?.message ?? "Checkout failed");
    }
    return rejectWithValue("Could not reach the store. Please try again.");
  }
});

//* REFRESH CART (current names, prices and discounts)
export const refreshCart = createAsyncThunk(
  "cart/refresh",
  async (_, { getState }) => {
    const ids = getUniqueProductIds((getState() as RootState).cart.items);
    return await loadProducts(ids);
  },
  // Skip the requests when the cart is empty
  {
    condition: (_, { getState }) =>
      (getState() as RootState).cart.items.length > 0,
  },
);

function getUniqueProductIds(items: CartLineItem[]): string[] {
  return [...new Set(items.map((i) => i.productId))];
}

// Products that failed to load are left out, so their items stay unchanged
async function loadProducts(ids: string[]): Promise<Product[]> {
  const results = await Promise.allSettled(
    ids.map((id) => productService.getProductById(id)),
  );
  return results
    .filter(
      (r): r is PromiseFulfilledResult<Product> => r.status === "fulfilled",
    )
    .map((r) => r.value);
}

function applyCurrentPrices(item: CartLineItem, product: Product) {
  item.itemName = getProductName(product);
  item.itemPrice = getProductFinalPrice(product);
  item.itemOriginalPrice = getProductPrice(product);
  item.itemDiscount = getProductDiscount(product);
}

//* FETCH SHIPPING
export const fetchShipping = createAsyncThunk(
  "cart/fetchShipping",
  async () => {
    return await settingService.getShipping();
  },
);

type CartState = {
  items: CartLineItem[];
  checkoutStatus: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  shipping: ShippingSettings | null; // null when not loaded or failed to load
  shippingStatus: "idle" | "loading" | "succeeded" | "failed";
  shippingRequestId: string | null; // only the latest request may set shipping
};

const initialState: CartState = {
  items: loadCartFromStorage(),
  checkoutStatus: "idle",
  error: null,
  shipping: null,
  shippingStatus: "idle",
  shippingRequestId: null,
};

// Shipping settings stay: they are the store's, not the customer's
function emptyCart(state: CartState) {
  state.items = [];
  state.checkoutStatus = "idle";
  state.error = null; // cart changed, so drop the old checkout error
  saveCartToStorage([]);
}

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {

    addItem: (state, action: PayloadAction<CartLineItem>) => {
      const incoming = action.payload;
      const existing = state.items.find(
        (i) =>
          i.productId === incoming.productId &&
          i.itemSize === incoming.itemSize,
      );
      if (existing) {
        existing.itemQuantity += incoming.itemQuantity;
      } else {
        state.items.push(incoming);
      }
      state.error = null; // cart changed, so drop the old checkout error
      saveCartToStorage(state.items);
    },

    increaseQuantity: (
      state,
      action: PayloadAction<{ productId: string; itemSize: ItemSize }>,
    ) => {
      const item = state.items.find(
        (i) =>
          i.productId === action.payload.productId &&
          i.itemSize === action.payload.itemSize,
      );
      if (item) item.itemQuantity += 1;
      state.error = null; // cart changed, so drop the old checkout error
      saveCartToStorage(state.items);
    },

    decreaseQuantity: (
      state,
      action: PayloadAction<{ productId: string; itemSize: ItemSize }>,
    ) => {
      const item = state.items.find(
        (i) =>
          i.productId === action.payload.productId &&
          i.itemSize === action.payload.itemSize,
      );
      if (item && item.itemQuantity > 1) item.itemQuantity -= 1;
      state.error = null; // cart changed, so drop the old checkout error
      saveCartToStorage(state.items);
    },

    removeItem: (
      state,
      action: PayloadAction<{ productId: string; itemSize: ItemSize }>,
    ) => {
      state.items = state.items.filter(
        (i) =>
          !(
            i.productId === action.payload.productId &&
            i.itemSize === action.payload.itemSize
          ),
      );
      state.error = null; // cart changed, so drop the old checkout error
      saveCartToStorage(state.items);
    },
    clearCart: emptyCart,
  },
  
  extraReducers: (builder) => {
    builder
      .addCase(checkout.pending, (state) => {
        state.checkoutStatus = "loading";
        state.error = null;
      })
      .addCase(checkout.fulfilled, (state) => {
        state.checkoutStatus = "succeeded";
        state.items = [];
        saveCartToStorage([]);
      })
      .addCase(checkout.rejected, (state, action) => {
        state.checkoutStatus = "failed";
        // Backend message from rejectWithValue; fallback if the thunk threw instead
        state.error =
          action.payload === undefined
            ? (action.error.message ?? "Checkout failed")
            : action.payload;
      })
      // Updates the items in the cart now, so removed items never come back
      .addCase(refreshCart.fulfilled, (state, action) => {
        for (const item of state.items) {
          const product = action.payload.find((p) => p._id === item.productId);
          if (product) applyCurrentPrices(item, product);
        }
        saveCartToStorage(state.items);
      })
      // Keeps the old settings, so the cart's note doesn't flicker; Checkout
      // waits for shippingStatus
      .addCase(fetchShipping.pending, (state, action) => {
        state.shippingStatus = "loading";
        state.shippingRequestId = action.meta.requestId;
      })
      .addCase(fetchShipping.fulfilled, (state, action) => {
        if (action.meta.requestId !== state.shippingRequestId) return;
        state.shipping = action.payload;
        state.shippingStatus = "succeeded";
      })
      .addCase(fetchShipping.rejected, (state, action) => {
        if (action.meta.requestId !== state.shippingRequestId) return;
        state.shipping = null;
        state.shippingStatus = "failed";
      })
      .addMatcher(isCustomerLeaving, emptyCart);
  },
});

export const {
  addItem,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
  clearCart,
  
} = cartSlice.actions;
export default cartSlice.reducer;

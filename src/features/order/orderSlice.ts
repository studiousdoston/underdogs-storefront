import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import OrderService, { type OrderDto } from "../../services/OrderService";
import {
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "@/lib/sweetAlert";
import { getApiErrorMessage, isNotFoundError } from "@/lib/utils/apiError";
import { logout } from "@/features/auth/memberSlice";

const orderService = new OrderService();

//* FETCH ALL (all statuses; frontend buckets by tab)
export const fetchMyOrders = createAsyncThunk("order/fetchMine", async () => {
  const result = await orderService.getMyOrders();
  return result.data;
});

//* FETCH ONE (the order details page)
export type OrderLoadError = "NOT_FOUND" | "FAILED";

export const fetchOrderById = createAsyncThunk<
  OrderDto,
  string,
  { rejectValue: OrderLoadError }
>("order/fetchById", async (orderId, { rejectWithValue }) => {
  try {
    return await orderService.getOrderById(orderId);
  } catch (err) {
    return rejectWithValue(isNotFoundError(err) ? "NOT_FOUND" : "FAILED");
  }
});

//* PAY (the address chosen and the shipping fee shown on the Checkout page,
// which also loads the current prices again after a failure)
export const payOrder = createAsyncThunk<
  OrderDto,
  { orderId: string; addressId: string; shippingFee: number },
  { rejectValue: string }
>(
  "order/pay",
  async ({ orderId, addressId, shippingFee }, { rejectWithValue }) => {
    try {
      const result = await orderService.payOrder(
        orderId,
        addressId,
        shippingFee,
      );
      await sweetTopSmallSuccessAlert("Order paid!");
      return result;
    } catch (err) {
      await sweetErrorHandling(err);
      return rejectWithValue(getApiErrorMessage(err));
    }
  },
);

//* DELETE
export const deleteOrder = createAsyncThunk(
  "order/delete",
  async (orderId: string, { rejectWithValue }) => {
    try {
      await orderService.deleteOrder(orderId);
      await sweetTopSmallSuccessAlert("Order cancelled");
      return orderId;
    } catch (err) {
      await sweetErrorHandling(err);
      return rejectWithValue(err);
    }
  },
);

type Status = "idle" | "loading" | "succeeded" | "failed";

type OrderState = {
  orders: OrderDto[];
  status: Status;
  //* Order details page
  current: OrderDto | null;
  currentId: string | null; // the order last asked for; current belongs to it
  currentStatus: Status;
  currentError: OrderLoadError | null;
  currentRequestId: string | null; // only the latest request may set current
};

const initialState: OrderState = {
  orders: [],
  status: "idle",
  current: null,
  currentId: null,
  currentStatus: "idle",
  currentError: null,
  currentRequestId: null,
};

const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyOrders.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchMyOrders.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.orders = action.payload;
      })
      .addCase(fetchMyOrders.rejected, (state) => {
        state.status = "failed";
      })
      // Clears the previous order, so it never shows while the next one loads
      .addCase(fetchOrderById.pending, (state, action) => {
        state.current = null;
        state.currentId = action.meta.arg;
        state.currentStatus = "loading";
        state.currentError = null;
        state.currentRequestId = action.meta.requestId;
      })
      .addCase(fetchOrderById.fulfilled, (state, action) => {
        if (action.meta.requestId !== state.currentRequestId) return;
        state.current = action.payload;
        state.currentStatus = "succeeded";
      })
      .addCase(fetchOrderById.rejected, (state, action) => {
        if (action.meta.requestId !== state.currentRequestId) return;
        state.currentStatus = "failed";
        state.currentError = action.payload ?? "FAILED";
      })
      .addCase(payOrder.fulfilled, (state, action) => {
        const idx = state.orders.findIndex((o) => o._id === action.payload._id);
        if (idx !== -1)
          state.orders[idx] = { ...state.orders[idx], ...action.payload };
      })
      .addCase(deleteOrder.fulfilled, (state, action) => {
        state.orders = state.orders.filter((o) => o._id !== action.payload);
      })
      // The next customer must not see these orders
      .addCase(logout.fulfilled, () => initialState);
  },
});

export default orderSlice.reducer;

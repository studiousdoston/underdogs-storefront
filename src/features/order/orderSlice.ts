import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import OrderService, { type OrderDto } from "../../services/OrderService";
import {
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "@/lib/sweetAlert";
import { getApiErrorMessage, isNotFoundError } from "@/lib/utils/apiError";
import { findCheckoutOrder } from "@/lib/utils/checkout";
import type { OrderFilter } from "@/lib/utils/orderFilter";
import { OrderStatus } from "@/lib/enums/order.enum";
import { isLoginOver } from "@/features/auth/memberSlice";

const orderService = new OrderService();

//* FETCH UNPAID (the order Checkout shows, also for the bar on My orders)
export const fetchUnpaidOrder = createAsyncThunk(
  "order/fetchUnpaid",
  async () => {
    const { data } = await orderService.getMyOrders(OrderStatus.IN_CART);
    return findCheckoutOrder(data);
  },
);

//* FETCH HISTORY (one page of My orders)
type HistoryQuery = {
  page: number;
  filter: OrderFilter;
  quiet: boolean; // this page is already shown and stays if the load fails
};
type HistoryPage = { orders: OrderDto[]; total: number; hasOrders: boolean };

export const fetchOrderHistory = createAsyncThunk<HistoryPage, HistoryQuery>(
  "order/fetchHistory",
  async ({ page, filter }) => {
    const { data, total } = await orderService.getOrderHistory(page, filter);
    const hasOrders = total > 0 || (await hasOrdersOutside(filter));
    return { orders: data, total, hasOrders };
  },
);

// Only asked when a filter is empty: is there no order at all, or only none here?
async function hasOrdersOutside(filter: OrderFilter): Promise<boolean> {
  if (filter === "ALL") return false;
  const { total } = await orderService.getOrderHistory(1, "ALL");
  return total > 0;
}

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
  //* Checkout and the bar on My orders
  unpaid: OrderDto | null; // kept while loading again and after a failure
  unpaidStatus: Status;
  unpaidRequestId: string | null; // only the latest request may set unpaid
  //* My orders page
  history: HistoryPage & {
    filter: OrderFilter; // the filter that total belongs to
    status: Status; // a quiet load only changes it when it succeeds
    isOutdated: boolean; // the last quiet load failed
    requestId: string | null; // only the latest request may set the page
  };
  //* Order details page
  current: OrderDto | null;
  currentId: string | null; // the order last asked for; current belongs to it
  currentStatus: Status;
  currentError: OrderLoadError | null;
  currentRequestId: string | null; // only the latest request may set current
};

// Paid or cancelled: Checkout has nothing to show anymore
function forgetUnpaidOrder(state: OrderState, orderId: string) {
  if (state.unpaid?._id === orderId) state.unpaid = null;
}

const initialState: OrderState = {
  unpaid: null,
  unpaidStatus: "idle",
  unpaidRequestId: null,
  history: {
    orders: [],
    total: 0,
    hasOrders: true,
    filter: "ALL",
    status: "idle",
    isOutdated: false,
    requestId: null,
  },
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
      .addCase(fetchUnpaidOrder.pending, (state, action) => {
        state.unpaidStatus = "loading";
        state.unpaidRequestId = action.meta.requestId;
      })
      .addCase(fetchUnpaidOrder.fulfilled, (state, action) => {
        if (action.meta.requestId !== state.unpaidRequestId) return;
        state.unpaid = action.payload;
        state.unpaidStatus = "succeeded";
      })
      .addCase(fetchUnpaidOrder.rejected, (state, action) => {
        if (action.meta.requestId !== state.unpaidRequestId) return;
        state.unpaidStatus = "failed";
      })
      .addCase(fetchOrderHistory.pending, ({ history }, action) => {
        if (!action.meta.arg.quiet) history.status = "loading";
        history.requestId = action.meta.requestId;
      })
      .addCase(fetchOrderHistory.fulfilled, ({ history }, action) => {
        if (action.meta.requestId !== history.requestId) return;
        Object.assign(history, action.payload);
        history.filter = action.meta.arg.filter;
        history.status = "succeeded";
        history.isOutdated = false;
      })
      .addCase(fetchOrderHistory.rejected, ({ history }, action) => {
        if (action.meta.requestId !== history.requestId) return;
        if (action.meta.arg.quiet) history.isOutdated = true;
        else history.status = "failed";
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
        forgetUnpaidOrder(state, action.payload._id);
      })
      .addCase(deleteOrder.fulfilled, (state, action) => {
        forgetUnpaidOrder(state, action.payload);
      })
      // The next customer must not see these orders
      .addMatcher(isLoginOver, () => initialState);
  },
});

export default orderSlice.reducer;

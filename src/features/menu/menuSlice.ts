import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Menu } from "@/lib/types/menu";
import ProductService from "@/services/ProductService";

const productService = new ProductService();

type MenuState = {
  menu: Menu | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  isAnswered: boolean; // the first load has ended; menu null = it failed
};

const initialState: MenuState = {
  menu: null,
  status: "idle",
  isAnswered: false,
};

//* FETCH MENU
// Once per visit; only a failed load can be repeated
export const fetchMenu = createAsyncThunk(
  "menu/fetch",
  async () => await productService.getMenu(),
  {
    condition: (_, { getState }) => {
      const { status } = (getState() as { menu: MenuState }).menu;
      return status === "idle" || status === "failed";
    },
  },
);

const menuSlice = createSlice({
  name: "menu",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMenu.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchMenu.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.isAnswered = true;
        state.menu = action.payload;
      })
      .addCase(fetchMenu.rejected, (state) => {
        state.status = "failed";
        state.isAnswered = true;
      });
  },
});

export default menuSlice.reducer;

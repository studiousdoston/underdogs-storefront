import { configureStore } from "@reduxjs/toolkit";
import memberReducer from "./features/auth/memberSlice";
import productReducer from "./features/product/productSlice";
import cartReducer from "./features/cart/cartSlice";
import orderReducer from "./features/order/orderSlice";
import addressReducer from "./features/address/addressSlice";
import likeReducer from "./features/like/likeSlice";
import reviewReducer from "./features/review/reviewSlice";
import newsReducer from "./features/news/newsSlice";
import menuReducer from "./features/menu/menuSlice";
export const store = configureStore({
  reducer: {
    member: memberReducer,
    product: productReducer,
    cart: cartReducer,
    order: orderReducer,
    address: addressReducer,
    like: likeReducer,
    review: reviewReducer,
    news: newsReducer,
    menu: menuReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Clothes from "./pages/Clothes";
import Accessories from "./pages/Accessories";
import ProductDetail from "./pages/ProductDetail";
import Orders from "./pages/Orders";
import { AuthModalProvider } from "./context/AuthModalContext";
import { AuthModal } from "./components/Modals/AuthModal";

import "./App.css";
import Auth from "./pages/Auth";
import { SearchModalProvider } from "./context/SearchModalContext";
import { SearchModal } from "./components/Modals/SearchModal";
import { CartModalProvider } from "./context/CartModalContext";
import { CartDrawer } from "./components/Modals/CartDrawer";
import { useAppDispatch, useAppSelector } from "./hooks";
import { useEffect } from "react";
import { fetchMe } from "./features/auth/memberSlice";
import CollabDetail from "./pages/CollabDetail";
import Checkout from "./pages/Checkout";
import { fetchLikedIds } from "./features/like/likeSlice";
import OrderDetail from "./pages/OrderDetail";
import Likes from "./pages/Likes";
import MyPage from "./pages/MyPage";
import { Addresses } from "./pages/MyPage/Addresses";
import { Profile } from "./pages/MyPage/Profile";
import { Security } from "@/pages/MyPage/Security";

function App() {
  const dispatch = useAppDispatch();

  const memberId = useAppSelector((state) => state.member.user?._id);

  useEffect(() => {
    dispatch(fetchMe());
  }, [dispatch]);

  // Liked ids once a member is known: login check, login or signup
  useEffect(() => {
    if (memberId) dispatch(fetchLikedIds());
  }, [dispatch, memberId]);

  return (
    <AuthModalProvider>
      <SearchModalProvider>
        <CartModalProvider>
          <BrowserRouter>
            <div className="layout">
              <Routes>
                <Route path="/auth" element={<Auth />} />
                <Route path="/" element={<Home />} />
                <Route path="/clothes" element={<Clothes />} />
                <Route path="/accessories" element={<Accessories />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/orders/:id" element={<OrderDetail />} />
                <Route path="/collabs/:collabSlug" element={<CollabDetail />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/likes" element={<Likes />} />
                {/* Each My Page section is a child route */}
                <Route path="/my-page" element={<MyPage />}>
                  <Route index element={<Profile />} />
                  <Route path="addresses" element={<Addresses />} />
                  <Route path="security" element={<Security />} />
                </Route>
              </Routes>
            </div>
            <AuthModal />
            <SearchModal />
            <CartDrawer />
          </BrowserRouter>
        </CartModalProvider>
      </SearchModalProvider>
    </AuthModalProvider>
  );
}

export default App;

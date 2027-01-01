import { useEffect } from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import Orders from "./pages/Orders";
import OrderDetail from "./pages/OrderDetail";
import Auth from "./pages/Auth";
import CollabDetail from "./pages/CollabDetail";
import Contact from "./pages/Contact";
import Checkout from "./pages/Checkout";
import Likes from "./pages/Likes";
import Review from "./pages/Review";
import Shipping from "./pages/Shipping";
import SizeGuide from "./pages/SizeGuide";
import MyPage from "./pages/MyPage";
import { Addresses } from "./pages/MyPage/Addresses";
import { Messages } from "./pages/MyPage/Messages";
import { Profile } from "./pages/MyPage/Profile";
import { Reviews } from "./pages/MyPage/Reviews";
import { Security } from "./pages/MyPage/Security";
import { AppLayout } from "./components/AppLayout";
import { TextPage } from "./components/TextPage";
import { AuthModalProvider } from "./context/AuthModalContext";
import { SearchModalProvider } from "./context/SearchModalContext";
import { CartModalProvider } from "./context/CartModalContext";
import { fetchMe } from "./features/auth/memberSlice";
import { fetchLikedIds } from "./features/like/likeSlice";
import { contactDraft } from "./features/contact/contactDraft";
import { reviewDraft } from "./features/review/reviewDraft";
import { useAppDispatch, useAppSelector } from "./hooks";
import { OUR_STORY } from "./lib/texts/ourStory";
import { PRIVACY } from "./lib/texts/privacy";
import { RETURNS } from "./lib/texts/returns";
import { SHIPPING } from "./lib/texts/shipping";
import { SIZE_GUIDE } from "./lib/texts/sizeGuide";
import { TERMS } from "./lib/texts/terms";
import { SHOP_PAGES } from "./lib/utils/shopPages";

import "./App.css";

// A data router: only this kind can ask before leaving a page (useBlocker in
// lib/unsavedChanges.ts)
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<AppLayout />}>
      <Route path="/auth" element={<Auth />} />
      <Route path="/" element={<Home />} />
      {/* key: another shop page starts fresh */}
      {Object.values(SHOP_PAGES).map((page) => (
        <Route
          key={page.path}
          path={page.path}
          element={<Shop key={page.path} page={page} />}
        />
      ))}
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/orders/:id" element={<OrderDetail />} />
      <Route path="/reviews/new/:orderItemId" element={<Review />} />
      <Route path="/reviews/:id/edit" element={<Review />} />
      <Route path="/collabs/:collabSlug" element={<CollabDetail />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/contact" element={<Contact />} />
      <Route path={SHIPPING.path} element={<Shipping />} />
      <Route path={SIZE_GUIDE.path} element={<SizeGuide />} />
      {[RETURNS, OUR_STORY, TERMS, PRIVACY].map((page) => (
        <Route
          key={page.path}
          path={page.path}
          element={<TextPage page={page} />}
        />
      ))}
      <Route path="/likes" element={<Likes />} />
      {/* Each My Page section is a child route */}
      <Route path="/my-page" element={<MyPage />}>
        <Route index element={<Profile />} />
        <Route path="addresses" element={<Addresses />} />
        <Route path="reviews" element={<Reviews />} />
        <Route path="messages" element={<Messages />} />
        <Route path="security" element={<Security />} />
      </Route>
      {/* Unknown addresses stay empty; without this the router shows its own page */}
      <Route path="*" element={null} />
    </Route>,
  ),
);

function App() {
  const dispatch = useAppDispatch();

  const memberId = useAppSelector((state) => state.member.user?._id);

  useEffect(() => {
    dispatch(fetchMe());
  }, [dispatch]);

  // Once a member is known: login check, login or signup
  useEffect(() => {
    if (!memberId) return;
    dispatch(fetchLikedIds());
    reviewDraft.dropOfOthers(memberId);
    contactDraft.dropOfOthers(memberId);
  }, [dispatch, memberId]);

  return (
    <AuthModalProvider>
      <SearchModalProvider>
        <CartModalProvider>
          <RouterProvider router={router} />
        </CartModalProvider>
      </SearchModalProvider>
    </AuthModalProvider>
  );
}

export default App;

import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { AuthModal } from "@/components/Modals/AuthModal";
import { CartDrawer } from "@/components/Modals/CartDrawer";
import { SearchModal } from "@/components/Modals/SearchModal";
import { fetchMenu } from "@/features/menu/menuSlice";
import { useNewsChecks } from "@/features/news/useNewsChecks";
import { useAppDispatch } from "@/hooks";
import { useOpenedPage } from "@/lib/useOpenedPage";

// Around every page: the page itself and the three global modals, which need
// the router. Opened pages start at the top. Also asks for news (the red dots) and loads the menu data once
export function AppLayout() {
  const dispatch = useAppDispatch();
  useNewsChecks();
  useOpenedPage();

  useEffect(() => {
    dispatch(fetchMenu());
  }, [dispatch]);

  return (
    <>
      <div className="layout">
        <Outlet />
      </div>
      <AuthModal />
      <SearchModal />
      <CartDrawer />
    </>
  );
}

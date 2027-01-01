import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { AuthModal } from "@/components/Modals/AuthModal";
import { CartDrawer } from "@/components/Modals/CartDrawer";
import { SearchModal } from "@/components/Modals/SearchModal";
import { fetchMenu } from "@/features/menu/menuSlice";
import { useNewsChecks } from "@/features/news/useNewsChecks";
import { useAppDispatch } from "@/hooks";

// Around every page: the page itself and the three global modals, which need
// the router. Also asks for news (the red dots) and loads the menu data once
export function AppLayout() {
  const dispatch = useAppDispatch();
  useNewsChecks();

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

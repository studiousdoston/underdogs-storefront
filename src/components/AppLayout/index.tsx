import { Outlet } from "react-router-dom";
import { AuthModal } from "@/components/Modals/AuthModal";
import { CartDrawer } from "@/components/Modals/CartDrawer";
import { SearchModal } from "@/components/Modals/SearchModal";
import { useNewsChecks } from "@/features/news/useNewsChecks";

// Around every page: the page itself and the three global modals, which need
// the router. Also asks for news (the red dots)
export function AppLayout() {
  useNewsChecks();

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

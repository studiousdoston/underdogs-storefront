import { Outlet } from "react-router-dom";
import { AuthModal } from "@/components/Modals/AuthModal";
import { CartDrawer } from "@/components/Modals/CartDrawer";
import { SearchModal } from "@/components/Modals/SearchModal";

// Around every page: the page itself and the three global modals, which need
// the router
export function AppLayout() {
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

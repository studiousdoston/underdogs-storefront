import { useCallback, useEffect } from "react";
import { fetchShipping } from "@/features/cart/cartSlice";
import { useAppDispatch, useAppSelector } from "@/hooks";

// The current shipping settings, loaded again when the page opens. null while
// loading and after an error
export function useShipping() {
  const dispatch = useAppDispatch();
  const { shipping, shippingStatus } = useAppSelector((state) => state.cart);
  const load = useCallback(() => void dispatch(fetchShipping()), [dispatch]);

  useEffect(load, [load]);

  return {
    shipping: shippingStatus === "succeeded" ? shipping : null,
    failed: shippingStatus === "failed",
    retry: load,
  };
}

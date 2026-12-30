import { useCallback, useEffect, useState } from "react";
import { useAppDispatch } from "@/hooks";
import { fetchAddresses } from "@/features/address/addressSlice";
import { fetchShipping } from "@/features/cart/cartSlice";
import { fetchMyOrders } from "@/features/order/orderSlice";

// Loads the unpaid order and the current shipping settings when the page opens
// (DeliveryAddress loads the addresses)
export function useCheckoutData() {
  const dispatch = useAppDispatch();
  // Orders already in Redux may be stale, so the page waits for its first load;
  // later reloads keep it on screen
  const [firstLoadDone, setFirstLoadDone] = useState(false);

  useEffect(() => {
    dispatch(fetchShipping());
    dispatch(fetchMyOrders()).finally(() => setFirstLoadDone(true));
  }, [dispatch]);

  // Also the addresses: their country may have changed in another tab.
  // Resolves when everything has been answered
  const reload = useCallback(async () => {
    await Promise.all([
      dispatch(fetchMyOrders()),
      dispatch(fetchShipping()),
      dispatch(fetchAddresses()),
    ]);
  }, [dispatch]);

  return { firstLoadDone, reload };
}

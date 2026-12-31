import { useCallback, useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks";
import { fetchUnpaidOrder } from "@/features/order/orderSlice";

// The order Checkout would show, loaded once when the page opens. If that
// fails there is no bar, but the orders still show
export function useUnpaidOrder() {
  const dispatch = useAppDispatch();
  const { unpaid, unpaidStatus } = useAppSelector((state) => state.order);
  const [firstLoadDone, setFirstLoadDone] = useState(false);
  const failed = unpaidStatus === "failed";

  useEffect(() => {
    dispatch(fetchUnpaidOrder()).finally(() => setFirstLoadDone(true));
  }, [dispatch]);

  const retry = useCallback(() => {
    if (failed) dispatch(fetchUnpaidOrder());
  }, [dispatch, failed]);

  return {
    firstLoadDone,
    unpaidOrder: unpaidStatus === "succeeded" ? unpaid : null,
    retry,
  };
}

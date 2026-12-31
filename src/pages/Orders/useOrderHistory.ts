import { useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks";
import { fetchOrderHistory } from "@/features/order/orderSlice";
import type { OrderFilter } from "@/lib/utils/orderFilter";
import { getLastPage } from "@/lib/utils/pagination";

const ORDERS_PER_PAGE = 10; // fixed in the backend

// One page of orders. Redux keeps the last page for the order details, so this
// waits for its own request instead of showing what is already there.
// loadNumber (from useNewsPage): 0 = wait; a higher one loads the page that is
// shown again quietly
export function useOrderHistory(
  page: number,
  filter: OrderFilter,
  loadNumber: number,
) {
  const dispatch = useAppDispatch();
  const history = useAppSelector((state) => state.order.history);
  const [attempt, setAttempt] = useState(0); // raised by retry()
  const [answeredKey, setAnsweredKey] = useState<string | null>(null);
  const shownKey = useRef<string | null>(null); // answeredKey, for the effect
  const key = `${filter}-${page}-${attempt}`;

  useEffect(() => {
    if (loadNumber === 0) return;
    let current = true;
    const quiet = shownKey.current === key;
    dispatch(fetchOrderHistory({ page, filter, quiet })).finally(() => {
      if (!current) return;
      shownKey.current = key;
      setAnsweredKey(key);
    });
    return () => {
      current = false;
    };
  }, [dispatch, page, filter, key, loadNumber]);

  const answered = answeredKey === key;
  const failed = answered && history.status === "failed";
  const loaded = answered && !failed;
  const lastPage = getLastPage(history.total, ORDERS_PER_PAGE);

  return {
    firstLoadDone: answeredKey !== null,
    // A page past the end is about to be replaced, so it still counts as loading
    loading: !answered || (loaded && page > lastPage),
    failed,
    orders: history.orders,
    hasOrders: history.hasOrders,
    lastPage: loaded ? lastPage : null, // null: not known yet
    // Of the last answer for this filter, so the page numbers stay while loading
    totalPages: history.filter === filter ? lastPage : 1,
    retry: () => setAttempt((n) => n + 1),
  };
}

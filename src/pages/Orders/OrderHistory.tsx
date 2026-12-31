import Typography from "@mui/joy/Typography";
import { useNewsPage } from "@/features/news/useNewsPage";
import { useLoadMyReviews } from "@/features/review/useLoadMyReviews";
import { useAppSelector } from "@/hooks";
import { useLastPageLimit, usePageParam } from "@/lib/usePageParam";
import { EmptyOrders } from "./EmptyOrders";
import { OrderPages } from "./OrderPages";
import { UnpaidOrderBar } from "./UnpaidOrderBar";
import { useOrderFilterParam } from "./useOrderFilterParam";
import { useOrderHistory } from "./useOrderHistory";
import { useUnpaidOrder } from "./useUnpaidOrder";
import styles from "./OrderHistory.module.css";

// Unpaid order bar, then the filters with the paid orders, or the empty message
export function OrderHistory() {
  const { page, setPage } = usePageParam();
  const { filter, setFilter } = useOrderFilterParam();
  const isOutdated = useAppSelector(
    ({ order, review }) => order.history.isOutdated || review.isOutdated,
  );
  const loadNumber = useNewsPage("orders", isOutdated);
  const history = useOrderHistory(page, filter, loadNumber);
  const unpaid = useUnpaidOrder();
  useLastPageLimit(page, setPage, history.lastPage);
  useLoadMyReviews(loadNumber); // for the "Write a review" buttons

  function handleRetry() {
    history.retry();
    unpaid.retry();
  }

  // Both together, so the bar doesn't push the list down later
  if (!history.firstLoadDone || !unpaid.firstLoadDone) {
    return <Typography level="body-md">Loading your orders...</Typography>;
  }

  return (
    <div className={styles.history}>
      {unpaid.unpaidOrder && <UnpaidOrderBar order={unpaid.unpaidOrder} />}
      {history.hasOrders || history.failed ? (
        <OrderPages
          history={history}
          page={page}
          filter={filter}
          onPageChange={setPage}
          onFilterChange={setFilter}
          onRetry={handleRetry}
        />
      ) : (
        <EmptyOrders />
      )}
    </div>
  );
}

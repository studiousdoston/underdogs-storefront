import { useRef } from "react";
import { Pagination } from "@/components/Pagination";
import type { OrderFilter } from "@/lib/utils/orderFilter";
import { scrollToAndFocus } from "@/lib/utils/scrollToAndFocus";
import { useKeptHeight } from "@/lib/useKeptHeight";
import { OrderFilters } from "./OrderFilters";
import { OrderList } from "./OrderList";
import type { useOrderHistory } from "./useOrderHistory";
import styles from "./OrderHistory.module.css";

type OrderPagesProps = {
  history: ReturnType<typeof useOrderHistory>;
  page: number;
  filter: OrderFilter;
  onPageChange: (page: number) => void;
  onFilterChange: (filter: OrderFilter) => void;
  onRetry: () => void;
};

// The filters and page numbers stay while the list between them loads
export function OrderPages({
  history: { orders, loading, failed, totalPages },
  page,
  filter,
  onPageChange,
  onFilterChange,
  onRetry,
}: OrderPagesProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const { keepHeight, minHeight } = useKeptHeight(listRef, loading);

  function handleFilter(next: OrderFilter) {
    keepHeight();
    onFilterChange(next);
  }

  function handlePage(next: number) {
    keepHeight();
    onPageChange(next);
    scrollToAndFocus(listRef.current);
  }

  // The button disappears, so the focus goes to the list
  function handleRetry() {
    onRetry();
    listRef.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <OrderFilters value={filter} onChange={handleFilter} />
      <div
        ref={listRef}
        tabIndex={-1}
        role="group"
        aria-label={`Orders, page ${page}`}
        aria-busy={loading}
        className={styles.listArea}
        style={{ minHeight }}
      >
        <OrderList
          orders={orders}
          filter={filter}
          loading={loading}
          failed={failed}
          onRetry={handleRetry}
        />
      </div>
      <Pagination page={page} totalPages={totalPages} onChange={handlePage} />
    </>
  );
}

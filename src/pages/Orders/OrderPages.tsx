import { ListArea } from "@/components/ListArea";
import { useListArea } from "@/components/ListArea/useListArea";
import { Pagination } from "@/components/Pagination";
import type { OrderFilter } from "@/lib/utils/orderFilter";
import { OrderFilters } from "./OrderFilters";
import { OrderList } from "./OrderList";
import type { useOrderHistory } from "./useOrderHistory";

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
  const { listRef, minHeight, keepHeight, handlePage, handleRetry } =
    useListArea({ loading, setPage: onPageChange, retry: onRetry });

  function handleFilter(next: OrderFilter) {
    keepHeight();
    onFilterChange(next);
  }

  return (
    <>
      <OrderFilters value={filter} onChange={handleFilter} />
      <ListArea
        ref={listRef}
        minHeight={minHeight}
        label={`Orders, page ${page}`}
        loading={loading}
      >
        <OrderList
          orders={orders}
          filter={filter}
          loading={loading}
          failed={failed}
          onRetry={handleRetry}
        />
      </ListArea>
      <Pagination page={page} totalPages={totalPages} onChange={handlePage} />
    </>
  );
}

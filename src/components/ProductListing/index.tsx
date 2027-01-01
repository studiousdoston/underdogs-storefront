import { FilterSidebar } from "@/components/FilterSidebar";
import { ListArea } from "@/components/ListArea";
import { useListArea } from "@/components/ListArea/useListArea";
import { LoadError } from "@/components/LoadError";
import { Pagination } from "@/components/Pagination";
import { ProductGrid } from "@/components/ProductGrid";
import { fetchMenu } from "@/features/menu/menuSlice";
import { useAppDispatch } from "@/hooks";
import { useListPosition } from "@/lib/useListPosition";
import { hasShopFilters, type ShopFilters } from "@/lib/utils/shopFilters";
import type { ShopPage } from "@/lib/utils/shopPages";
import { ListingHeader } from "./ListingHeader";
import { useCatalog } from "./useCatalog";
import { useFilterChoices } from "./useFilterChoices";
import { useShopFilters } from "./useShopFilters";
import styles from "./ProductListing.module.css";

type ProductListingProps = {
  page: ShopPage;
};

// The one product list of the shop pages: filters left, products right
export function ProductListing({ page: shopPage }: ProductListingProps) {
  const dispatch = useAppDispatch();
  const { filters, changeFilters, clearFilters } = useShopFilters(shopPage);
  const choices = useFilterChoices(shopPage, filters);
  const { page, setPage, loading, failed, products, total, totalPages, retry } =
    useCatalog(shopPage, filters);
  const { listRef, minHeight, keepHeight, focusList, handlePage, handleRetry } =
    useListArea({ loading, setPage, retry: retryAll });
  const returnHeight = useListPosition(listRef, loading);
  const hasFilters = hasShopFilters(filters);

  // The menu data too; it loads again only if it failed
  function retryAll() {
    retry();
    dispatch(fetchMenu());
  }

  function handleChange(changes: Partial<ShopFilters>) {
    keepHeight();
    changeFilters(changes);
  }

  // The button disappears, so the focus goes to the list
  function handleClear() {
    keepHeight();
    clearFilters();
    focusList();
  }

  return (
    <div className={styles.listing}>
      <FilterSidebar
        filters={filters}
        choices={choices}
        hasPersonFilter={Boolean(shopPage.hasPersonFilter)}
        onChange={handleChange}
      />
      <div className={styles.gridArea}>
        <ListingHeader
          total={failed ? null : total}
          loading={loading}
          onClear={hasFilters ? handleClear : null}
        />
        <ListArea
          ref={listRef}
          minHeight={loading ? (returnHeight ?? minHeight) : undefined}
          label={`Products, page ${page}`}
          loading={loading}
        >
          {failed ? (
            <LoadError what="the products" onRetry={handleRetry} />
          ) : (
            <ProductGrid
              products={products}
              loading={loading}
              emptyText={
                hasFilters
                  ? "No products match these filters."
                  : "There are no products here yet."
              }
            />
          )}
        </ListArea>
        <Pagination
          page={page}
          totalPages={totalPages}
          onChange={handlePage}
        />
      </div>
    </div>
  );
}

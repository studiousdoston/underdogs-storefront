import { useEffect, useRef } from "react";
import { useAppSelector } from "@/hooks";
import { LoadError } from "@/components/LoadError";
import { ProductGrid } from "@/components/ProductGrid";
import { Pagination } from "@/components/Pagination";
import { getLastPage } from "@/lib/utils/pagination";
import { useLikedProducts } from "./useLikedProducts";
import { useLikesPageParam } from "./useLikesPageParam";
import { EmptyLikes } from "./EmptyLikes";

const LIMIT = 8;

// Skeletons, an error, the empty message, or the grid with page numbers
export function LikedProducts() {
  const gridRef = useRef<HTMLDivElement>(null);
  const { page, setPage } = useLikesPageParam();
  const { loading, failed, products, total, retry } = useLikedProducts(
    page,
    LIMIT,
  );
  // Wait for the liked ids too, so cards never show empty hearts first;
  // if they fail ("failed"), the products still show
  const likeStatus = useAppSelector((state) => state.like.status);
  const waitingForLikes = likeStatus === "idle" || likeStatus === "loading";
  const lastPage = getLastPage(total, LIMIT);

  // A page past the end (e.g. an old link after likes were removed) goes to the last page
  useEffect(() => {
    if (!loading && !failed && page > lastPage) {
      setPage(lastPage, { replace: true });
    }
  }, [loading, failed, page, lastPage, setPage]);

  function handlePageChange(next: number) {
    setPage(next);
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (failed) return <LoadError what="your likes" onRetry={retry} />;
  if (loading || waitingForLikes) return <ProductGrid products={[]} loading />;
  if (total === 0) return <EmptyLikes />;

  return (
    <div ref={gridRef}>
      <ProductGrid products={products} />
      <Pagination
        page={page}
        totalPages={lastPage}
        onChange={handlePageChange}
      />
    </div>
  );
}

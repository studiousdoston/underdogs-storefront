import { useRef } from "react";
import { useAppSelector } from "@/hooks";
import { LoadError } from "@/components/LoadError";
import { ProductGrid } from "@/components/ProductGrid";
import { Pagination } from "@/components/Pagination";
import { useLikedProducts } from "./useLikedProducts";
import { EmptyLikes } from "./EmptyLikes";

// Skeletons, an error, the empty message, or the grid with page numbers
export function LikedProducts() {
  const gridRef = useRef<HTMLDivElement>(null);
  const { page, setPage, loading, failed, products, total, totalPages, retry } =
    useLikedProducts();
  // Wait for the liked ids too, so cards never show empty hearts first;
  // if they fail ("failed"), the products still show
  const likeStatus = useAppSelector((state) => state.like.status);
  const waitingForLikes = likeStatus === "idle" || likeStatus === "loading";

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
        totalPages={totalPages}
        onChange={handlePageChange}
      />
    </div>
  );
}

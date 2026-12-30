// ProductListing.tsx
import { useEffect, useRef, useState } from "react";
import ProductService from "@/services/ProductService";
import type { Accessory } from "@/lib/types/accessories";
import type { Cloth } from "@/lib/types/clothes";
import { FilterSidebar } from "../FilterSidebar";
import { ProductGrid } from "../ProductGrid";
import { Pagination } from "@/components/Pagination";
import styles from "./ProductListing.module.css";

type ProductListingProps = {
  typeOptions: { label: string; value: string }[];
  productType: "cloth" | "accessory";
};

const productService = new ProductService();
const LIMIT = 8;

export function ProductListing({
  typeOptions,
  productType,
}: ProductListingProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [products, setProducts] = useState<Cloth[] | Accessory[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<
    "price_asc" | "price_desc" | "newest" | "popular"
  >("price_asc");
  const [category, setCategory] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  //* FETCHING
  useEffect(() => {
    setLoading(true);
    const request =
      productType === "cloth"
        ? productService.getClothes({ sort, category, page, limit: LIMIT })
        : productService.getAccessories({ sort, category, page, limit: LIMIT });

    request
      .then((res) => {
        setProducts(res.data);
        setTotal(res.total);
      })
      .catch((err) => console.error("fetching failed:", err))
      .finally(() => setLoading(false));
  }, [sort, category, page, productType]);

  //* HANDLERS

  const handleSortChange = (newSort: typeof sort) => {
    setSort(newSort);
    setPage(1);
  };

  const handleCategoryChange = (newCategory: string | undefined) => {
    setCategory(newCategory);
    setPage(1);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const totalPages = Math.ceil(total / LIMIT);

  return (
    <div className={styles.listing}>
      <FilterSidebar
        typeOptions={typeOptions}
        sort={sort}
        category={category}
        onSortChange={handleSortChange}
        onCategoryChange={handleCategoryChange}
      />
      <div className={styles.gridArea} ref={gridRef}>
        <ProductGrid products={products} loading={loading} />
        {!loading && (
          <Pagination
            page={page}
            totalPages={totalPages}
            onChange={handlePageChange}
          />
        )}
      </div>
    </div>
  );
}

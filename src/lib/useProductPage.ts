import { useEffect, useState } from "react";
import type { ProductPage } from "@/lib/types/catalog";
import { useLastPageLimit, usePageParam } from "@/lib/usePageParam";
import { getLastPage } from "@/lib/utils/pagination";

const PRODUCTS_PER_PAGE = 8;

export type LoadProducts = (
  page: number,
  limit: number,
) => Promise<ProductPage>;

// The answer of one request, with what was asked; result is null after an error
type Answer = {
  load: LoadProducts;
  page: number;
  attempt: number;
  result: ProductPage | null;
};

// One page of a product list; the page is in the URL. "load" must stay the same
// function until the list itself changes (another filter). Only the answer of
// the latest request is shown, so an old one never replaces it
export function useProductPage(load: LoadProducts) {
  const { page, setPage } = usePageParam();
  const [attempt, setAttempt] = useState(0); // raised by retry()
  const [answer, setAnswer] = useState<Answer | null>(null);
  // The last answer without an error: the total stays while another page loads
  const [loaded, setLoaded] = useState<Answer | null>(null);

  useEffect(() => {
    let current = true;
    load(page, PRODUCTS_PER_PAGE)
      .catch(() => null)
      .then((result) => {
        if (!current) return;
        const newAnswer = { load, page, attempt, result };
        setAnswer(newAnswer);
        if (result) setLoaded(newAnswer);
      });
    return () => {
      current = false;
    };
  }, [load, page, attempt]);

  const isCurrent =
    answer?.load === load && answer.page === page && answer.attempt === attempt;
  const result = isCurrent ? answer.result : null;
  const lastPage = result ? getLastPage(result.total, PRODUCTS_PER_PAGE) : null;
  useLastPageLimit(page, setPage, lastPage);

  const total = loaded?.load === load ? (loaded.result?.total ?? null) : null;

  return {
    page,
    setPage,
    // A page past the end is about to be replaced, so it still counts as loading
    loading: !isCurrent || (lastPage !== null && page > lastPage),
    failed: isCurrent && !result,
    products: result?.data ?? [],
    total, // null: not known yet for this list
    totalPages: getLastPage(total ?? 0, PRODUCTS_PER_PAGE),
    retry: () => setAttempt((n) => n + 1),
  };
}

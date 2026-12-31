import { useEffect, useState } from "react";
import type { ProductReviewPage } from "@/lib/types/review";
import { getLastPage } from "@/lib/utils/pagination";
import ReviewService from "@/services/ReviewService";

const reviewService = new ReviewService();
const REVIEWS_PER_PAGE = 10; // fixed in the backend

type ReviewQuery = {
  page: number;
  onlyWithPhotos: boolean;
};

// The answer of one request; result is null after an error
type ReviewAnswer = {
  query: ReviewQuery;
  result: ProductReviewPage | null;
};

async function loadReviews(
  productId: string,
  query: ReviewQuery,
): Promise<ReviewAnswer> {
  const { page, onlyWithPhotos } = query;
  try {
    const result = await reviewService.getProductReviews(
      productId,
      page,
      onlyWithPhotos,
    );
    return { query, result };
  } catch {
    return { query, result: null };
  }
}

// The reviews of one product (the component has the product id as key). Every
// change makes a new query object, and only the answer of that object is shown
export function useProductReviews(productId: string) {
  const [query, setQuery] = useState<ReviewQuery>({
    page: 1,
    onlyWithPhotos: false,
  });
  const [answer, setAnswer] = useState<ReviewAnswer | null>(null);
  // The last answer without an error: summary and page numbers stay visible
  const [loaded, setLoaded] = useState<ReviewAnswer | null>(null);

  useEffect(() => {
    let current = true;
    loadReviews(productId, query).then((newAnswer) => {
      if (!current) return;
      setAnswer(newAnswer);
      if (!newAnswer.result) return;
      setLoaded(newAnswer);
      // Reviews were deleted meanwhile and this page is gone
      const lastPage = getLastPage(newAnswer.result.total, REVIEWS_PER_PAGE);
      if (query.page > lastPage) setQuery({ ...query, page: lastPage });
    });
    return () => {
      current = false;
    };
  }, [productId, query]);

  const isCurrent = answer?.query === query;
  const isSameFilter = loaded?.query.onlyWithPhotos === query.onlyWithPhotos;

  return {
    ...query,
    loading: !isCurrent,
    failed: isCurrent && answer.result === null,
    reviews: isCurrent ? (answer.result?.data ?? []) : [],
    summary: loaded?.result?.summary ?? null,
    totalPages: isSameFilter
      ? getLastPage(loaded?.result?.total ?? 0, REVIEWS_PER_PAGE)
      : 1,
    setPage: (page: number) => setQuery({ ...query, page }),
    togglePhotos: () =>
      setQuery({ page: 1, onlyWithPhotos: !query.onlyWithPhotos }),
    retry: () => setQuery({ ...query }),
  };
}

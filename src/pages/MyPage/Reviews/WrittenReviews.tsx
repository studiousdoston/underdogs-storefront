import { useRef } from "react";
import { Pagination } from "@/components/Pagination";
import type { MyReview } from "@/lib/types/review";
import { useLastPageLimit, usePageParam } from "@/lib/usePageParam";
import { getLastPage, getPageItems } from "@/lib/utils/pagination";
import { scrollToAndFocus } from "@/lib/utils/scrollToAndFocus";
import { ReviewRow } from "./ReviewRow";
import styles from "../MyPageList.module.css";

const REVIEWS_PER_PAGE = 10;

type WrittenReviewsProps = {
  reviews: MyReview[]; // all of them, at least one
};

// Paged in the browser: the buttons on the orders need all reviews anyway
export function WrittenReviews({ reviews }: WrittenReviewsProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const { page: askedPage, setPage } = usePageParam();
  const lastPage = getLastPage(reviews.length, REVIEWS_PER_PAGE);
  const page = Math.min(askedPage, lastPage);
  useLastPageLimit(askedPage, setPage, lastPage);

  function handlePage(next: number) {
    setPage(next);
    scrollToAndFocus(listRef.current);
  }

  return (
    <>
      <ul
        ref={listRef}
        tabIndex={-1}
        aria-label={`My reviews, page ${page}`}
        className={`${styles.list} ${styles.pagedList}`}
      >
        {getPageItems(reviews, page, REVIEWS_PER_PAGE).map((review) => (
          <ReviewRow key={review._id} review={review} />
        ))}
      </ul>
      <Pagination page={page} totalPages={lastPage} onChange={handlePage} />
    </>
  );
}

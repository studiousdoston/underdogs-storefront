import { getPageNumbers } from "@/lib/utils/pagination";
import styles from "./Pagination.module.css";

type PaginationProps = {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
};

// ‹ 1 … 4 5 6 … 10 ›; hidden when there is only one page
export function Pagination({ page, totalPages, onChange }: PaginationProps) {
  if (totalPages <= 1) return null;
  const hasPrevious = page > 1;
  const hasNext = page < totalPages;

  return (
    <nav className={styles.pagination} aria-label="Pages">
      <button
        type="button"
        className={styles.pageArrow}
        aria-label="Previous page"
        disabled={!hasPrevious}
        onClick={() => onChange(page - 1)}
        style={{ visibility: hasPrevious ? "visible" : "hidden" }}
      >
        ‹
      </button>

      {getPageNumbers(page, totalPages).map((p, i) =>
        p === "..." ? (
          <span key={`dots-${i}`} className={styles.pageDots}>
            …
          </span>
        ) : (
          <button
            type="button"
            key={p}
            className={styles.pageNumber}
            aria-label={`Page ${p}`}
            aria-current={p === page ? "page" : undefined}
            style={{ opacity: p === page ? 1 : 0.5 }}
            onClick={() => onChange(p)}
          >
            {p}
          </button>
        ),
      )}

      <button
        type="button"
        className={styles.pageArrow}
        aria-label="Next page"
        disabled={!hasNext}
        onClick={() => onChange(page + 1)}
        style={{ visibility: hasNext ? "visible" : "hidden" }}
      >
        ›
      </button>
    </nav>
  );
}

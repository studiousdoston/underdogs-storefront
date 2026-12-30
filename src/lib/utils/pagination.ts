export type PageItem = number | "...";

// First, last, and the pages next to the current one; "..." for the gaps
export function getPageNumbers(page: number, totalPages: number): PageItem[] {
  const pages: PageItem[] = [];
  const window = 1;

  for (let p = 1; p <= totalPages; p++) {
    if (
      p === 1 ||
      p === totalPages ||
      (p >= page - window && p <= page + window)
    ) {
      pages.push(p);
    } else if (pages[pages.length - 1] !== "...") {
      pages.push("...");
    }
  }
  return pages;
}

// "?page=2" value as a page number; anything but a whole number >= 1 is 1
export function parsePageParam(raw: string | null): number {
  const page = Number(raw);
  return Number.isInteger(page) && page >= 1 ? page : 1;
}

// At least 1, so an empty list still has a page to show
export function getLastPage(total: number, limit: number): number {
  return Math.max(1, Math.ceil(total / limit));
}

import { useCallback, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { parsePageParam } from "@/lib/utils/pagination";

const PAGE_PARAM = "page";

type SetPage = (next: number, options?: { replace?: boolean }) => void;

function withPage(params: URLSearchParams, page: number): URLSearchParams {
  const next = new URLSearchParams(params);
  if (page === 1) next.delete(PAGE_PARAM);
  else next.set(PAGE_PARAM, String(page));
  return next;
}

// The page lives in the URL (/likes?page=2), so Back and a refresh keep it.
// Page 1 has no parameter; other parameters stay
export function usePageParam(): { page: number; setPage: SetPage } {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = parsePageParam(searchParams.get(PAGE_PARAM));

  // The page already shown is skipped, else Back would seem to do nothing
  const setPage = useCallback<SetPage>(
    (next, options) => {
      if (next === page) return;
      setSearchParams((params) => withPage(params, next), options);
    },
    [page, setSearchParams],
  );

  return { page, setPage };
}

// A page past the end (an old link, or its last item was removed) goes to the
// last page. lastPage: null until it is known
export function useLastPageLimit(
  page: number,
  setPage: SetPage,
  lastPage: number | null,
) {
  useEffect(() => {
    if (lastPage !== null && page > lastPage) {
      setPage(lastPage, { replace: true });
    }
  }, [page, setPage, lastPage]);
}

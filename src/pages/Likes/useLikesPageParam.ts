import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { parsePageParam } from "@/lib/utils/pagination";

// The page lives in the URL (/likes?page=2), so Back from a product returns
// to it. Page 1 has no parameter
export function useLikesPageParam() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = parsePageParam(searchParams.get("page"));

  const setPage = useCallback(
    (next: number, options?: { replace?: boolean }) => {
      setSearchParams(next === 1 ? {} : { page: String(next) }, options);
    },
    [setSearchParams],
  );

  return { page, setPage };
}

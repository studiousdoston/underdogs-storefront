import { useSearchParams } from "react-router-dom";
import {
  parseOrderFilter,
  toStatusParam,
  type OrderFilter,
} from "@/lib/utils/orderFilter";

// The filter lives in the URL (/orders?status=DELIVERED), none for "All".
// A new filter drops the page, so it starts at page 1
export function useOrderFilterParam() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filter = parseOrderFilter(searchParams.get("status"));

  function setFilter(next: OrderFilter) {
    if (next === filter) return;
    const status = toStatusParam(next);
    setSearchParams(status ? { status } : {});
  }

  return { filter, setFilter };
}

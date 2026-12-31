import { useState, type RefObject } from "react";

// While a new page loads, the list keeps the height it had, so the page doesn't
// jump. Call keepHeight right before the change
export function useKeptHeight(
  listRef: RefObject<HTMLElement | null>,
  loading: boolean,
) {
  const [oldHeight, setOldHeight] = useState(0);

  function keepHeight() {
    setOldHeight(listRef.current?.offsetHeight ?? 0);
  }

  return { keepHeight, minHeight: loading ? oldHeight : undefined };
}

import { useRef } from "react";
import { useKeptHeight } from "@/lib/useKeptHeight";
import { scrollToAndFocus } from "@/lib/utils/scrollToAndFocus";

type ListAreaOptions = {
  loading: boolean;
  setPage: (page: number) => void;
  retry: () => void;
};

// What every list with pages does: it keeps its height while loading, and the
// focus moves to it when the clicked button is gone or far away
export function useListArea({ loading, setPage, retry }: ListAreaOptions) {
  const listRef = useRef<HTMLDivElement>(null);
  const { keepHeight, minHeight } = useKeptHeight(listRef, loading);

  function focusList() {
    listRef.current?.focus({ preventScroll: true });
  }

  function handlePage(next: number) {
    keepHeight();
    setPage(next);
    scrollToAndFocus(listRef.current);
  }

  function handleRetry() {
    retry();
    focusList();
  }

  // Call keepHeight right before a new filter
  return { listRef, minHeight, keepHeight, focusList, handlePage, handleRetry };
}

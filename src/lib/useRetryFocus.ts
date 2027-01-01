import { useRef } from "react";

// "Try again" disappears when it is clicked, so the focus goes to the area
// around it: a ListArea with this ref
export function useRetryFocus(retry: () => void) {
  const areaRef = useRef<HTMLDivElement>(null);

  function handleRetry() {
    retry();
    areaRef.current?.focus({ preventScroll: true });
  }

  return { areaRef, handleRetry };
}

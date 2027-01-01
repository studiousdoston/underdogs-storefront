import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { isPageReturning } from "@/lib/utils/listPosition";
import { showElement } from "@/lib/utils/scrollToAndFocus";

// The router state of links that also go to the top of the page that is already
// open. The address can't tell them from a filter that was cleared
export const TO_TOP = { toTop: true };

// Where a page starts when a link opens it: at the top, or at the part named
// after the "#". Only another path counts as another page, so filters and pages
// of a list (after the "?") scroll nothing. Back and a refresh keep their place
export function useOpenedPage() {
  const { key, pathname, hash, state } = useLocation();
  const isToTop = Boolean(state?.toTop);
  const isBack = useNavigationType() === "POP";
  const shownPath = useRef<string | null>(null); // null: the store just opened

  useLayoutEffect(() => {
    const before = shownPath.current;
    shownPath.current = pathname;
    // The router calls the first page "POP" too
    const isReturning = before === null ? isPageReturning() : isBack;
    if (isReturning) return;

    if (hash) showElement(document.getElementById(hash.slice(1)));
    else if (isToTop || before !== pathname)
      window.scrollTo({ top: 0, behavior: "instant" });
  }, [key, pathname, hash, isToTop, isBack]);
}

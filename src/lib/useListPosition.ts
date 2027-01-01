import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  type RefObject,
} from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import {
  findListPosition,
  saveListPosition,
  scrollToListPosition,
} from "@/lib/utils/listPosition";

const FIRST_VISIT = "default"; // the router's key before any click

// Anything the customer scrolls with
const SCROLL_INPUTS = ["wheel", "touchstart", "pointerdown", "keydown"];

// Back and a refresh return to the same place of a list. Gives the height the
// list had there, to keep while it loads; undefined on a new visit
export function useListPosition(
  listRef: RefObject<HTMLElement | null>,
  loading: boolean,
): number | undefined {
  const { key, pathname, search } = useLocation();
  const isReturning = useNavigationType() === "POP";
  const visit = `${key}${pathname}${search}`;
  const position = useMemo(
    () => (isReturning ? findListPosition(visit) : undefined),
    [isReturning, visit],
  );

  const isNewVisit = useRef(!isReturning); // how the page was opened
  const hasScrolled = useRef(false);

  // A newly opened page starts at the top; only when it opens
  useLayoutEffect(() => {
    if (isNewVisit.current) window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  // Right away, while the list still loads
  useLayoutEffect(() => {
    hasScrolled.current = false;
    if (!position) return;
    if (listRef.current) scrollToListPosition(position, listRef.current);

    const stop = () => void (hasScrolled.current = true);
    SCROLL_INPUTS.forEach((name) => window.addEventListener(name, stop));
    return () =>
      SCROLL_INPUTS.forEach((name) => window.removeEventListener(name, stop));
  }, [listRef, position]);

  // Once more with the loaded list, unless the customer already scrolled
  useLayoutEffect(() => {
    if (loading || hasScrolled.current || !position) return;
    if (listRef.current) scrollToListPosition(position, listRef.current);
  }, [listRef, position, loading]);

  // While another page opens, the browser may scroll before this one is gone;
  // its history already has the other visit then
  useEffect(() => {
    function save() {
      const shownKey = window.history.state?.key ?? FIRST_VISIT;
      if (listRef.current && shownKey === key) {
        saveListPosition(visit, listRef.current);
      }
    }
    if (!loading) save(); // now the height is known
    window.addEventListener("scroll", save, { passive: true });
    return () => window.removeEventListener("scroll", save);
  }, [listRef, key, visit, loading]);

  return position?.height;
}

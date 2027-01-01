import { useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks";
import type { NewsPage } from "@/lib/types/news";
import { markNewsSeen, selectHasNews } from "./newsSlice";

// For the page that shows the news. First it is marked as seen, then the list
// loads, so a reply in between counts as new again. If marking fails, the list
// still loads.
// Returns which load it is: 0 = wait, 1 = the first, more = load again quietly,
// after news or if the last quiet load failed (isOutdated)
export function useNewsPage(page: NewsPage, isOutdated: boolean): number {
  const dispatch = useAppDispatch();
  const hasNews = useAppSelector((state) => selectHasNews(state, [page]));
  const checkNumber = useAppSelector((state) => state.news.checkNumber);
  const handledCheck = useRef<number | null>(null); // null: just opened
  const [loadNumber, setLoadNumber] = useState(0);

  // Once when the page opens, then once per answered check
  useEffect(() => {
    if (handledCheck.current === checkNumber) return;
    const isOpening = handledCheck.current === null;
    handledCheck.current = checkNumber;
    if (!isOpening && !hasNews && !isOutdated) return;
    dispatch(markNewsSeen(page)).finally(() => setLoadNumber((n) => n + 1));
  }, [dispatch, page, checkNumber, hasNews, isOutdated]);

  return loadNumber;
}

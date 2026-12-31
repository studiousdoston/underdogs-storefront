import { useEffect } from "react";
import { useAppDispatch } from "@/hooks";
import { fetchMyReviews } from "./reviewSlice";

// Loads my reviews when the page opens; the buttons read them from Redux and
// show nothing until they are there. loadNumber: from useNewsPage
export function useLoadMyReviews(loadNumber = 1) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (loadNumber > 0) dispatch(fetchMyReviews({ quiet: loadNumber > 1 }));
  }, [dispatch, loadNumber]);
}

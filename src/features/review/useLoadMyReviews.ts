import { useEffect } from "react";
import { useAppDispatch } from "@/hooks";
import { fetchMyReviews } from "./reviewSlice";

// Loads my reviews when the page opens; the buttons read them from Redux and
// show nothing until they are there
export function useLoadMyReviews(enabled = true) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (enabled) dispatch(fetchMyReviews());
  }, [dispatch, enabled]);
}

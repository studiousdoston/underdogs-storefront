import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/hooks";
import { checkNews } from "./newsSlice";

const CHECK_INTERVAL = 60_000;

// The only place that decides when the store asks for news. checkNews itself
// skips a hidden tab, a running request and quick repeats
export function useNewsChecks() {
  const dispatch = useAppDispatch();
  const memberId = useAppSelector((state) => state.member.user?._id);
  const { pathname } = useLocation();

  // After the login check or a login, and on another page
  useEffect(() => {
    if (memberId) dispatch(checkNews());
  }, [dispatch, memberId, pathname]);

  // Every minute, and when the customer comes back to the tab
  useEffect(() => {
    if (!memberId) return;
    const check = () => void dispatch(checkNews());
    const timer = setInterval(check, CHECK_INTERVAL);
    document.addEventListener("visibilitychange", check);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, [dispatch, memberId]);
}

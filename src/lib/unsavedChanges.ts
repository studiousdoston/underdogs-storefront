import { useEffect, useEffectEvent } from "react";
import { useBlocker, useLocation } from "react-router-dom";
import { sweetConfirmDialog } from "@/lib/sweetAlert";
import { AUTH_URL } from "@/lib/utils/authForm";

// True while the open form has changes that logging out would lose
let isUnsaved = false;

export function hasUnsavedChanges(): boolean {
  return isUnsaved;
}

export function confirmLeaving(): Promise<boolean> {
  return sweetConfirmDialog(
    "Leave without saving?",
    "Your changes will be lost.",
    "Leave",
    "Stay",
  );
}

// Asks before another page opens (links and Back); the browser asks itself
// before the tab is closed or reloaded. Logging out asks in AuthModal.
// staysAtLogin: for a form that guests can use too and that has a draft; its
// changes stay when somebody logs in or out, so then nobody is asked
export function useUnsavedChanges(
  hasChanges: boolean,
  onLeave: () => void,
  { staysAtLogin = false } = {},
) {
  const { pathname } = useLocation();
  // Only on the form's own page: right after leaving it, this still runs for a
  // moment, and a quick Back must not be stopped
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      hasChanges &&
      currentLocation.pathname === pathname &&
      nextLocation.pathname !== pathname &&
      !(staysAtLogin && nextLocation.pathname === AUTH_URL),
  );

  const askToLeave = useEffectEvent(async () => {
    if (blocker.state !== "blocked") return;
    if (!(await confirmLeaving())) return blocker.reset();
    onLeave();
    blocker.proceed();
  });

  useEffect(() => {
    if (blocker.state === "blocked") void askToLeave();
  }, [blocker.state]);

  useEffect(() => {
    if (!hasChanges) return;
    const askBrowser = (e: BeforeUnloadEvent) => e.preventDefault();
    isUnsaved = !staysAtLogin;
    window.addEventListener("beforeunload", askBrowser);
    return () => {
      isUnsaved = false;
      window.removeEventListener("beforeunload", askBrowser);
    };
  }, [hasChanges, staysAtLogin]);
}

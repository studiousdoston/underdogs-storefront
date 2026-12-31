import { useEffect, useEffectEvent } from "react";
import { useBlocker } from "react-router-dom";
import { sweetConfirmDialog } from "@/lib/sweetAlert";

// True while the open form has changes that are not saved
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
// before the tab is closed or reloaded. Logging out asks in AuthModal
export function useUnsavedChanges(hasChanges: boolean, onLeave: () => void) {
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      hasChanges && currentLocation.pathname !== nextLocation.pathname,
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
    isUnsaved = true;
    window.addEventListener("beforeunload", askBrowser);
    return () => {
      isUnsaved = false;
      window.removeEventListener("beforeunload", askBrowser);
    };
  }, [hasChanges]);
}

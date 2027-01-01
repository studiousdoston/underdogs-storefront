import { useRef, useState } from "react";
import { getApiErrorMessage } from "@/lib/utils/apiError";
import { isSessionError } from "@/lib/utils/sessionErrors";

type ErrorText = string | null;

// null for the end of a login: lib/sessionGuard.ts shows that in a popup
export function getSendingError(err: unknown): ErrorText {
  return isSessionError(err) ? null : getApiErrorMessage(err);
}

// Sends a form once at a time and keeps the error to show in it
export function useFormSending() {
  const [error, setError] = useState<ErrorText>(null);
  const [sending, setSending] = useState(false);
  const isSending = useRef(false); // true at once, before sending renders

  // toError: for forms that show some errors in another place
  async function send(
    request: () => Promise<void>,
    toError: (err: unknown) => ErrorText | Promise<ErrorText> = getSendingError,
  ) {
    if (isSending.current) return;
    isSending.current = true;
    setSending(true);
    setError(null);
    try {
      await request();
    } catch (err) {
      setError(await toError(err));
    } finally {
      isSending.current = false;
      setSending(false);
    }
  }

  return { error, setError, sending, send };
}

import { useCallback, useEffect, useState } from "react";

// The answer of one request; attempt says which request it belongs to
type Answer<T> = {
  attempt: number;
  data: T | null; // null when loading failed
};

// Loads something once when the component opens, and again with retry(). "load"
// must stay the same function
export function useLoaded<T>(load: () => Promise<T>) {
  const [attempt, setAttempt] = useState(0); // raised by retry()
  const [answer, setAnswer] = useState<Answer<T> | null>(null);

  useEffect(() => {
    let current = true;
    load()
      .catch(() => null)
      .then((data) => {
        if (current) setAnswer({ attempt, data });
      });
    return () => {
      current = false;
    };
  }, [load, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  return {
    data: answer?.data ?? null,
    failed: answer !== null && answer.data === null, // also while retrying
    loading: answer?.attempt !== attempt,
    retry,
  };
}

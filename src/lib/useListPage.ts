import { useEffect, useState } from "react";
import { useLastPageLimit, usePageParam } from "@/lib/usePageParam";
import { getLastPage } from "@/lib/utils/pagination";

// One page of a list, and how many items there are on all pages
export type ListPage<T> = { data: T[]; total: number };

export type LoadList<T> = (page: number, limit: number) => Promise<ListPage<T>>;

type ListPageOptions = {
  limit: number;
  // From useNewsPage: 0 = wait; a higher one loads the shown page again quietly
  loadNumber?: number;
  // Called after each load; must stay the same function, like a state setter
  onAnswer?: (failed: boolean) => void;
};

// What was asked
type Query<T> = { load: LoadList<T>; page: number; attempt: number };

// The answer of one request; result is null after an error
type Answer<T> = Query<T> & { result: ListPage<T> | null };

function isAnswerOf<T>(answer: Answer<T> | null, query: Query<T>): boolean {
  return (
    answer?.load === query.load &&
    answer.page === query.page &&
    answer.attempt === query.attempt
  );
}

// A failed quiet load keeps the list that is already shown
function pickAnswer<T>(before: Answer<T> | null, next: Answer<T>): Answer<T> {
  const keepsOld = !next.result && before?.result && isAnswerOf(before, next);
  return keepsOld ? before : next;
}

// One page of a list; the page is in the URL. "load" must stay the same
// function until the list itself changes (another filter). Only the answer of
// the latest request is shown, so an old one never replaces it
export function useListPage<T>(
  load: LoadList<T>,
  { limit, loadNumber = 1, onAnswer }: ListPageOptions,
) {
  const { page, setPage } = usePageParam();
  const [attempt, setAttempt] = useState(0); // raised by retry()
  const [answer, setAnswer] = useState<Answer<T> | null>(null);
  // The last answer without an error: the total stays while another page loads
  const [loaded, setLoaded] = useState<Answer<T> | null>(null);

  useEffect(() => {
    if (loadNumber === 0) return;
    let current = true;
    load(page, limit)
      .catch(() => null)
      .then((result) => {
        if (!current) return;
        const newAnswer = { load, page, attempt, result };
        setAnswer((before) => pickAnswer(before, newAnswer));
        if (result) setLoaded(newAnswer);
        onAnswer?.(result === null);
      });
    return () => {
      current = false;
    };
  }, [load, page, limit, attempt, loadNumber, onAnswer]);

  const isCurrent = isAnswerOf(answer, { load, page, attempt });
  const result = isCurrent ? (answer?.result ?? null) : null;
  const lastPage = result ? getLastPage(result.total, limit) : null;
  useLastPageLimit(page, setPage, lastPage);

  const total = loaded?.load === load ? (loaded.result?.total ?? null) : null;

  return {
    page,
    setPage,
    // A page past the end is about to be replaced, so it still counts as loading
    loading: !isCurrent || (lastPage !== null && page > lastPage),
    failed: isCurrent && !result,
    items: result?.data ?? [],
    total, // null: not known yet for this list
    totalPages: getLastPage(total ?? 0, limit),
    retry: () => setAttempt((n) => n + 1),
  };
}

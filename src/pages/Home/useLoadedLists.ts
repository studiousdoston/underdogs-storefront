import { useEffect, useEffectEvent, useRef, useState } from "react";
import type { SectionStatus } from "@/components/ProductSection/SectionContent";

// null = the last request for this choice failed
type Lists<C extends string, T> = Partial<Record<C, T[] | null>>;

function getStatus(list: unknown[] | null | undefined): SectionStatus {
  if (list === undefined) return "loading";
  if (list === null) return "failed";
  return list.length > 0 ? "ready" : "empty";
}

// One list for each choice, loaded the first time it is chosen and kept while
// the page is open. Every answer is saved under its own choice, so a late one
// never shows under another. Choosing a failed one again loads it again
export function useLoadedLists<C extends string, T>(
  firstChoice: C,
  load: (choice: C) => Promise<T[]>,
) {
  const [choice, setChoice] = useState(firstChoice);
  const [lists, setLists] = useState<Lists<C, T>>({});
  const running = useRef(new Set<C>());

  function save(which: C, list: T[] | null | undefined) {
    setLists((current) => ({ ...current, [which]: list }));
  }

  async function request(which: C) {
    if (running.current.has(which)) return;
    running.current.add(which);
    const list = await load(which).catch(() => null);
    running.current.delete(which);
    save(which, list);
  }

  const requestFirst = useEffectEvent(() => void request(firstChoice));
  useEffect(() => requestFirst(), []);

  function choose(next: C) {
    setChoice(next);
    if (lists[next]) return;
    save(next, undefined); // a failed one shows as loading again
    void request(next);
  }

  return {
    choice,
    choose,
    list: lists[choice] ?? [],
    status: getStatus(lists[choice]),
    retry: () => choose(choice),
  };
}

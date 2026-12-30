import { useCallback, useEffect, useState } from "react";
import LikeService from "@/services/LikeService";
import type { Product } from "@/lib/types/product";

const likeService = new LikeService();

// The answer of one request; key says which request it belongs to
type LikedResult = {
  key: string;
  products: Product[];
  total: number;
  failed: boolean;
};

function requestKey(page: number, attempt: number): string {
  return `${page}-${attempt}`;
}

async function loadLikedPage(
  page: number,
  limit: number,
  key: string,
): Promise<LikedResult> {
  try {
    const { data, total } = await likeService.getLikedProducts(page, limit);
    return { key, products: data, total, failed: false };
  } catch {
    return { key, products: [], total: 0, failed: true };
  }
}

// One page of liked products. A snapshot: unliking on the page keeps the card
// until the next load. Answers of older requests are ignored
export function useLikedProducts(page: number, limit: number) {
  const [attempt, setAttempt] = useState(0); // bumped by retry()
  const [result, setResult] = useState<LikedResult | null>(null);
  const key = requestKey(page, attempt);

  useEffect(() => {
    let current = true;
    loadLikedPage(page, limit, key).then((answer) => {
      if (current) setResult(answer);
    });
    return () => {
      current = false;
    };
  }, [page, limit, key]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  // Derived, so a new page or retry shows loading at once (no stale cards)
  const isCurrent = result?.key === key;

  return {
    loading: !isCurrent,
    failed: isCurrent && result.failed,
    products: isCurrent ? result.products : [],
    total: isCurrent ? result.total : 0,
    retry,
  };
}

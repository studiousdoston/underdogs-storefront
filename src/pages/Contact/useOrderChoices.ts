import { useEffect, useState } from "react";
import {
  loadOrderChoices,
  type OrderChoices,
} from "@/features/contact/loadOrderChoices";

function isAnswered(choices: OrderChoices | null, orderId: string | null) {
  if (!choices) return false;
  if (!orderId || choices.missingId === orderId) return true;
  return choices.orders.some(({ _id }) => _id === orderId);
}

// Loaded once; again only if the address asks for an order that isn't there
export function useOrderChoices(orderId: string | null) {
  const [choices, setChoices] = useState<OrderChoices | null>(null);
  const [failed, setFailed] = useState(false);
  const isReady = isAnswered(choices, orderId);

  useEffect(() => {
    if (isReady || failed) return;
    let current = true;
    loadOrderChoices(orderId).then(
      (loaded) => current && setChoices(loaded),
      () => current && setFailed(true),
    );
    return () => {
      current = false;
    };
  }, [orderId, isReady, failed]);

  return {
    orders: choices?.orders ?? [],
    loading: !isReady && !failed,
    failed,
    isMissing: orderId !== null && choices?.missingId === orderId,
    retry: () => setFailed(false),
  };
}

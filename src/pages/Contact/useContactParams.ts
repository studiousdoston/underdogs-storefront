import { useSearchParams } from "react-router-dom";
import type { MessageTopic } from "@/lib/enums/message.enum";
import {
  CONTACT_ORDER_PARAM,
  CONTACT_TOPIC_PARAM,
} from "@/lib/utils/contactUrl";
import { parseMessageTopic } from "@/lib/utils/messageTopic";

// The topic and the order live in the address, so links can choose them, and a
// refresh and the way back from the login keep them. replace: a choice is no
// step for Back
export function useContactParams() {
  const [params, setParams] = useSearchParams();

  function setParam(name: string, value: string) {
    setParams(
      (before) => {
        const next = new URLSearchParams(before);
        if (value) next.set(name, value);
        else next.delete(name);
        return next;
      },
      { replace: true, preventScrollReset: true },
    );
  }

  return {
    topic: parseMessageTopic(params.get(CONTACT_TOPIC_PARAM)),
    orderId: params.get(CONTACT_ORDER_PARAM) || null,
    setTopic: (topic: MessageTopic) => setParam(CONTACT_TOPIC_PARAM, topic),
    setOrderId: (orderId: string) => setParam(CONTACT_ORDER_PARAM, orderId),
  };
}

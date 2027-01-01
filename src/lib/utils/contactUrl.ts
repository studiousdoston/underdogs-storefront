import type { MessageTopic } from "@/lib/enums/message.enum";

export const CONTACT_URL = "/contact";
export const CONTACT_TOPIC_PARAM = "topic";
export const CONTACT_ORDER_PARAM = "order";

export const MY_MESSAGES_URL = "/my-page/messages";

// The form with this topic, and for ORDER this order, already chosen
export function getContactUrl(topic: MessageTopic, orderId?: string): string {
  const params = new URLSearchParams({ [CONTACT_TOPIC_PARAM]: topic });
  if (orderId) params.set(CONTACT_ORDER_PARAM, orderId);
  return `${CONTACT_URL}?${params}`;
}

import type { SelectOption } from "@/components/SelectField";
import { MessageTopic } from "@/lib/enums/message.enum";

export const MESSAGE_TOPIC_NAMES: Record<MessageTopic, string> = {
  [MessageTopic.ORDER]: "An order",
  [MessageTopic.PRODUCT]: "A product",
  [MessageTopic.ACCOUNT]: "My account",
  [MessageTopic.OTHER]: "Something else",
};

export const MESSAGE_TOPIC_OPTIONS: SelectOption<MessageTopic>[] =
  Object.values(MessageTopic).map((topic) => ({
    value: topic,
    name: MESSAGE_TOPIC_NAMES[topic],
  }));

// The topic in the address; an unknown one counts as not chosen
export function parseMessageTopic(raw: string | null): MessageTopic | null {
  return Object.values(MessageTopic).find((topic) => topic === raw) ?? null;
}

import type { MessageTopic } from "@/lib/enums/message.enum";
import type { Reply } from "@/lib/types/reply";

// One message in GET /member/messages
export type OwnMessage = {
  _id: string;
  messageTopic: MessageTopic;
  messageText: string;
  orderId?: string;
  messageReply?: Reply; // missing until the store answered
  createdAt: string;
};

// POST /member/messages. From a customer: orderId, and the backend knows who
// it is. From a guest: name, email and orderNumber
export type MessageInput = {
  topic: MessageTopic;
  text: string;
  orderId?: string;
  name?: string;
  email?: string;
  orderNumber?: string;
};

// What is typed in the form; the topic and the order are in the address
export type ContactFormValues = {
  text: string;
  name: string; // the last three: only of guests
  email: string;
  orderNumber: string;
};

export type ContactField = keyof ContactFormValues | "topic" | "order";

export type ContactErrors = Partial<Record<ContactField, string>>;

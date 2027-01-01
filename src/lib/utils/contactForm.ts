import { MessageTopic } from "@/lib/enums/message.enum";
import type {
  ContactErrors,
  ContactFormValues,
  MessageInput,
} from "@/lib/types/message";
import { getTextLength } from "@/lib/utils/textLength";

// Same limits and messages as the backend's messageInput.ts
export const MAX_MESSAGE_TEXT = 2000;
const MAX_NAME = 50;
const MAX_EMAIL = 254;
const MAX_ORDER_NUMBER = 50;

const EMAIL =
  /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i;

export const ORDER_NOT_FOUND =
  "We could not find this order. Please choose another one.";

export const EMPTY_CONTACT_VALUES: ContactFormValues = {
  text: "",
  name: "",
  email: "",
  orderNumber: "",
};

// What the form sends besides the typed values
export type ContactChoice = {
  topic: MessageTopic | null;
  orderId: string | null;
  isGuest: boolean;
};

function toOneLine(text: string): string {
  return text.trim().replace(/\s+/g, " ");
}

// The backend saves it in small letters too
export function toEmail(text: string): string {
  return text.trim().toLowerCase();
}

//* CHECKS: the message to show, or undefined when the value is fine
function checkText(text: string): string | undefined {
  const length = getTextLength(text);
  if (length === 0) return "Please write a message.";
  if (length <= MAX_MESSAGE_TEXT) return undefined;
  return `The message can be at most ${MAX_MESSAGE_TEXT} characters.`;
}

function checkName(name: string): string | undefined {
  const { length } = toOneLine(name);
  if (length === 0) return "Please enter your name.";
  if (length <= MAX_NAME) return undefined;
  return `The name can be at most ${MAX_NAME} characters.`;
}

function checkEmail(text: string): string | undefined {
  const email = toEmail(text);
  const isValid = email.length <= MAX_EMAIL && EMAIL.test(email);
  return isValid ? undefined : "Please enter a valid email address.";
}

function checkOrderNumber(orderNumber: string): string | undefined {
  if (toOneLine(orderNumber).length <= MAX_ORDER_NUMBER) return undefined;
  return `The order number can be at most ${MAX_ORDER_NUMBER} characters.`;
}

function checkGuest(
  values: ContactFormValues,
  topic: MessageTopic | null,
): ContactErrors {
  return {
    name: checkName(values.name),
    email: checkEmail(values.email),
    orderNumber:
      topic === MessageTopic.ORDER
        ? checkOrderNumber(values.orderNumber)
        : undefined,
  };
}

// The errors of all fields
export function validateContactForm(
  values: ContactFormValues,
  { topic, isGuest }: ContactChoice,
): ContactErrors {
  return {
    topic: topic ? undefined : "Please choose a topic.",
    text: checkText(values.text),
    ...(isGuest && checkGuest(values, topic)),
  };
}

export function hasContactErrors(errors: ContactErrors): boolean {
  return Object.values(errors).some(Boolean);
}

//* SENDING (only for values that validateContactForm accepted)
export function toMessageInput(
  values: ContactFormValues,
  topic: MessageTopic,
  { orderId, isGuest }: ContactChoice,
): MessageInput {
  const isAboutOrder = topic === MessageTopic.ORDER;
  const message = { topic, text: values.text.trim() };
  if (!isGuest) {
    return { ...message, orderId: (isAboutOrder && orderId) || undefined };
  }
  const orderNumber = isAboutOrder ? toOneLine(values.orderNumber) : "";
  return {
    ...message,
    name: toOneLine(values.name),
    email: toEmail(values.email),
    orderNumber: orderNumber || undefined,
  };
}

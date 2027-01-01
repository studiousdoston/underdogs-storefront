import { useEffect, useRef, useState } from "react";
import { contactDraft } from "@/features/contact/contactDraft";
import { sendContactMessage } from "@/features/contact/sendContactMessage";
import type { MessageTopic } from "@/lib/enums/message.enum";
import type {
  ContactErrors,
  ContactField,
  ContactFormValues,
} from "@/lib/types/message";
import { useUnsavedChanges } from "@/lib/unsavedChanges";
import { getSendingError, useFormSending } from "@/lib/useFormSending";
import { isNotFoundError } from "@/lib/utils/apiError";
import {
  EMPTY_CONTACT_VALUES,
  hasContactErrors,
  ORDER_NOT_FOUND,
  toEmail,
  toMessageInput,
  validateContactForm,
} from "@/lib/utils/contactForm";
import { focusFirstError } from "@/lib/utils/focusFirstError";
import { isSessionError } from "@/lib/utils/sessionErrors";
import { useContactParams } from "./useContactParams";
import type { Sender } from "./useSender";

const FORM_KEY = "contact"; // there is only one contact form

// guestEmail: null when a customer wrote
type OnSent = (guestEmail: string | null) => void;

// The values with their draft, the question before leaving, and sending
export function useContactForm(sender: Sender, onSent: OnSent) {
  const memberId = sender.kind === "customer" ? sender.member._id : null;
  const isGuest = sender.kind === "guest";
  const { topic, orderId, setTopic, setOrderId } = useContactParams();
  const [values, setValues] = useState(
    () => contactDraft.find(memberId, FORM_KEY) ?? EMPTY_CONTACT_VALUES,
  );
  const [errors, setErrors] = useState<ContactErrors>({});
  const [failures, setFailures] = useState(0); // goes up with each failed try
  const { error, setError, sending, send } = useFormSending();
  const formRef = useRef<HTMLFormElement>(null);

  const isWritten = values.text.trim() !== "";
  useUnsavedChanges(isWritten, contactDraft.clear, { staysAtLogin: true });

  useEffect(() => {
    if (isWritten) {
      contactDraft.save({ memberId, formKey: FORM_KEY, values });
    } else contactDraft.clear();
  }, [memberId, isWritten, values]);

  // After the fields are unlocked again
  useEffect(() => {
    if (failures > 0) focusFirstError(formRef.current);
  }, [failures]);

  function clearError(field: ContactField) {
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setError(null);
  }

  function setField(field: keyof ContactFormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    clearError(field);
  }

  function chooseTopic(next: MessageTopic) {
    setTopic(next);
    clearError("topic");
  }

  function chooseOrder(next: string) {
    setOrderId(next);
    clearError("order");
  }

  function showErrors(next: ContactErrors) {
    setErrors(next);
    setFailures((n) => n + 1);
  }

  // The text above the button, or null if the error is shown somewhere else
  function explainError(err: unknown): string | null {
    if (isSessionError(err)) return null; // a popup
    const isOrderGone = isNotFoundError(err);
    showErrors(isOrderGone ? { order: ORDER_NOT_FOUND } : {});
    return isOrderGone ? null : getSendingError(err);
  }

  async function submit() {
    if (sender.kind === "checking") return;
    const choice = { topic, orderId, isGuest };
    const invalid = validateContactForm(values, choice);
    if (!topic || hasContactErrors(invalid)) return showErrors(invalid);

    setErrors({});
    await send(async () => {
      await sendContactMessage(toMessageInput(values, topic, choice), isGuest);
      contactDraft.clear();
      onSent(isGuest ? toEmail(values.email) : null);
    }, explainError);
  }

  return {
    formRef,
    topic,
    orderId,
    values,
    // A link can choose the topic too
    errors: topic ? { ...errors, topic: undefined } : errors,
    error,
    sending,
    setField,
    chooseTopic,
    chooseOrder,
    submit,
  };
}

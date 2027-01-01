import type { ContactFormValues } from "@/lib/types/message";
import { createFormDraft } from "@/lib/utils/formDraft";

// Stays after logging in and out; forgotten after leaving the form and sending
export const contactDraft = createFormDraft<ContactFormValues>();

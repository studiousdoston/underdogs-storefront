import type { ReviewFormValues } from "@/lib/types/review";
import { createFormDraft } from "@/lib/utils/formDraft";

// Never store it: it has photos, height and weight. Forgotten after leaving the
// form, saving and logging out
export const reviewDraft = createFormDraft<ReviewFormValues>();

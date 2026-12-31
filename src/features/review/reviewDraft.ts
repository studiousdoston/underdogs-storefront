import type { ReviewFormValues } from "@/lib/types/review";

// What a customer typed, kept in memory only (it has photos, height and
// weight), so it is still there when they log in again after a login ended.
// A reload forgets it; so do leaving the form, saving and logging out
type ReviewDraft = {
  memberId: string;
  formKey: string; // which review it belongs to
  values: ReviewFormValues;
};

let draft: ReviewDraft | null = null;

export function saveReviewDraft(newDraft: ReviewDraft) {
  draft = newDraft;
}

export function findReviewDraft(
  memberId: string,
  formKey: string,
): ReviewFormValues | null {
  const isSame = draft?.memberId === memberId && draft.formKey === formKey;
  return isSame && draft ? draft.values : null;
}

export function clearReviewDraft() {
  draft = null;
}

// Called when a customer is logged in: another one's draft is forgotten
export function dropOtherReviewDrafts(memberId: string) {
  if (draft?.memberId !== memberId) draft = null;
}

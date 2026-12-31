import { useEffect, useRef, useState } from "react";
import {
  clearReviewDraft,
  findReviewDraft,
  saveReviewDraft,
} from "@/features/review/reviewDraft";
import { useAppSelector } from "@/hooks";
import { useUnsavedChanges } from "@/lib/unsavedChanges";
import type {
  ReviewFormValues,
  ReviewInput,
  ReviewSubject,
} from "@/lib/types/review";
import { getApiErrorMessage } from "@/lib/utils/apiError";
import {
  hasReviewChanges,
  toReviewFormValues,
  toReviewInput,
  validateReviewForm,
} from "@/lib/utils/reviewForm";
import ReviewService from "@/services/ReviewService";

const reviewService = new ReviewService();

function sendReview({ review, orderItemId }: ReviewSubject, input: ReviewInput) {
  return review
    ? reviewService.updateReview(review._id, input)
    : reviewService.createReview(orderItemId, input);
}

// The typed values with their draft, the question before leaving, and saving
export function useReviewForm(subject: ReviewSubject, onSaved: () => void) {
  const loggedInId = useAppSelector((state) => state.member.user?._id ?? "");
  const [memberId] = useState(loggedInId); // the draft's owner never changes
  const formKey = subject.review ? subject.review._id : subject.orderItemId;

  const [initial] = useState(() => toReviewFormValues(subject.review));
  const [values, setValues] = useState(
    () => findReviewDraft(memberId, formKey) ?? initial,
  );
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const isSending = useRef(false); // true at once, before saving renders

  const hasChanges = hasReviewChanges(initial, values);
  useUnsavedChanges(hasChanges, clearReviewDraft);

  // If the login ends, this form disappears; the draft brings the values back
  useEffect(() => {
    if (hasChanges) saveReviewDraft({ memberId, formKey, values });
    else clearReviewDraft();
  }, [memberId, formKey, values, hasChanges]);

  function setField<K extends keyof ReviewFormValues>(
    field: K,
    value: ReviewFormValues[K],
  ) {
    setValues((prev) => ({ ...prev, [field]: value }));
    setError(null); // it was about the old values
  }

  async function send(rating: number) {
    isSending.current = true;
    setSaving(true);
    try {
      await sendReview(subject, toReviewInput(rating, values));
      clearReviewDraft();
      onSaved();
    } catch (err) {
      setError(getApiErrorMessage(err));
      setSaving(false);
    } finally {
      isSending.current = false;
    }
  }

  async function submit() {
    if (isSending.current) return;
    const invalid = validateReviewForm(values);
    setError(invalid);
    if (!invalid && values.rating !== null) await send(values.rating);
  }

  return { values, setField, hasChanges, error, saving, submit };
}

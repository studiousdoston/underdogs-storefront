import type {
  OwnReview,
  ReviewFormValues,
  ReviewInput,
  ReviewPhoto,
} from "@/lib/types/review";
import { REVIEW_PHOTO, validatePhoto } from "@/lib/utils/photoFile";

// Same limits, order and messages as the backend's reviewInput.ts
export const MAX_REVIEW_PHOTOS = 3;
export const MAX_REVIEW_TEXT = 1000;

const TOO_MANY_PHOTOS = `A review can have at most ${MAX_REVIEW_PHOTOS} photos.`;
const HEIGHT = { name: "Height", min: 100, max: 250, unit: "cm" };
const WEIGHT = { name: "Weight", min: 30, max: 250, unit: "kg" };

export function toReviewFormValues(review?: OwnReview): ReviewFormValues {
  return {
    rating: review?.reviewRating ?? null,
    text: review?.reviewText ?? "",
    photos: review?.reviewPhotos ?? [],
    height: review?.reviewHeight?.toString() ?? "",
    weight: review?.reviewWeight?.toString() ?? "",
  };
}

//* CHANGES
function hasSamePhotos(a: ReviewPhoto[], b: ReviewPhoto[]): boolean {
  return a.length === b.length && a.every((photo, i) => photo === b[i]);
}

export function hasReviewChanges(
  before: ReviewFormValues,
  now: ReviewFormValues,
): boolean {
  return (
    before.rating !== now.rating ||
    before.text !== now.text ||
    before.height !== now.height ||
    before.weight !== now.weight ||
    !hasSamePhotos(before.photos, now.photos)
  );
}

//* CHECKS
// As the backend counts: without spaces at the start and the end
export function getReviewTextLength(text: string): number {
  return text.trim().length;
}

function validateNumber(value: string, rule: typeof HEIGHT): string | null {
  const text = value.trim();
  if (!text) return null;
  const { name, min, max, unit } = rule;
  const isValid =
    /^\d+$/.test(text) && Number(text) >= min && Number(text) <= max;
  return isValid
    ? null
    : `${name} must be a whole number from ${min} to ${max} ${unit}.`;
}

// The message to show, or null when the review can be sent
export function validateReviewForm(values: ReviewFormValues): string | null {
  if (values.rating === null) return "Please choose 1 to 5 stars.";
  if (getReviewTextLength(values.text) > MAX_REVIEW_TEXT) {
    return `The review can be at most ${MAX_REVIEW_TEXT} characters.`;
  }
  return (
    validateNumber(values.height, HEIGHT) ??
    validateNumber(values.weight, WEIGHT)
  );
}

//* SENDING
function toOptionalNumber(value: string): number | undefined {
  return value.trim() ? Number(value) : undefined;
}

// Only for values that validateReviewForm accepted
export function toReviewInput(
  rating: number,
  values: ReviewFormValues,
): ReviewInput {
  return {
    rating,
    text: values.text.trim() || undefined,
    height: toOptionalNumber(values.height),
    weight: toOptionalNumber(values.weight),
    photos: values.photos,
  };
}

//* PHOTOS
// Adds the good files up to the limit; error is about the first refused one
export function addReviewPhotos(
  photos: ReviewPhoto[],
  files: File[],
): { photos: ReviewPhoto[]; error: string | null } {
  const errors = files.map((file) => validatePhoto(file, REVIEW_PHOTO));
  const all = [...photos, ...files.filter((_, i) => errors[i] === null)];
  const firstError = errors.find((error) => error !== null) ?? null;

  return {
    photos: all.slice(0, MAX_REVIEW_PHOTOS),
    error:
      firstError ?? (all.length > MAX_REVIEW_PHOTOS ? TOO_MANY_PHOTOS : null),
  };
}

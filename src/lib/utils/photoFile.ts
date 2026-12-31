// Same limits and messages as the backend, which checks the photo again
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

type PhotoRule = {
  types: string[];
  typeError: string;
};

export const MEMBER_PHOTO: PhotoRule = {
  types: ["image/jpeg", "image/png", "image/webp"],
  typeError: "Only JPG, PNG and WebP photos are allowed.",
};

export const REVIEW_PHOTO: PhotoRule = {
  types: [...MEMBER_PHOTO.types, "image/avif"],
  typeError: "Only JPG, PNG, WebP and AVIF photos are allowed.",
};

// For the file picker
export function getPhotoAccept(rule: PhotoRule): string {
  return rule.types.join(",");
}

// The message to show, or null when the photo can be uploaded
export function validatePhoto(photo: File, rule: PhotoRule): string | null {
  if (!rule.types.includes(photo.type)) return rule.typeError;
  if (photo.size > MAX_PHOTO_BYTES) return "The photo can be at most 5 MB.";
  return null;
}

// Same limits and messages as the backend, which checks the photo again
const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

export const PHOTO_ACCEPT = PHOTO_TYPES.join(","); // for the file picker

// The message to show, or null when the photo can be uploaded
export function validatePhoto(photo: File): string | null {
  if (!PHOTO_TYPES.includes(photo.type)) {
    return "Only JPG, PNG and WebP photos are allowed.";
  }
  if (photo.size > MAX_PHOTO_BYTES) return "The photo can be at most 5 MB.";
  return null;
}

import { useCallback } from "react";
import { X } from "lucide-react";
import { resolveImageUrl } from "@/lib/types/product";
import type { ReviewPhoto } from "@/lib/types/review";
import styles from "./PhotoPreview.module.css";

type PhotoPreviewProps = {
  photo: ReviewPhoto;
  number: number; // from 1
  onRemove: () => void;
};

export function PhotoPreview({ photo, number, onRemove }: PhotoPreviewProps) {
  // A new file gets a temporary address, given back when the picture goes. Always
  // returns a cleanup (it does nothing for a saved photo): without one React
  // would call this again with null
  const showPhoto = useCallback(
    (img: HTMLImageElement) => {
      const url =
        typeof photo === "string"
          ? resolveImageUrl(photo)
          : URL.createObjectURL(photo);
      img.src = url;
      return () => URL.revokeObjectURL(url);
    },
    [photo],
  );

  return (
    <li className={styles.preview}>
      <img ref={showPhoto} alt={`Photo ${number}`} className={styles.photo} />
      <button
        type="button"
        className={styles.remove}
        aria-label={`Remove photo ${number}`}
        onClick={onRemove}
      >
        <X size={16} />
      </button>
    </li>
  );
}

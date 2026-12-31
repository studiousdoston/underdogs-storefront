import { useRef, useState } from "react";
import Typography from "@mui/joy/Typography";
import { FormError } from "@/components/FormError";
import { PhotoPicker } from "@/components/PhotoPicker";
import { sweetConfirmDialog } from "@/lib/sweetAlert";
import type { ReviewPhoto } from "@/lib/types/review";
import { getPhotoAccept, REVIEW_PHOTO } from "@/lib/utils/photoFile";
import { addReviewPhotos, MAX_REVIEW_PHOTOS } from "@/lib/utils/reviewForm";
import { PhotoDropZone } from "./PhotoDropZone";
import { PhotoPreview } from "./PhotoPreview";
import styles from "./ReviewPhotos.module.css";

type ReviewPhotosProps = {
  photos: ReviewPhoto[];
  locked: boolean; // while saving
  onChange: (photos: ReviewPhoto[]) => void;
};

export function ReviewPhotos({ photos, locked, onChange }: ReviewPhotosProps) {
  const [error, setError] = useState<string | null>(null);
  const addButtonRef = useRef<HTMLButtonElement>(null);

  function handleAdd(files: File[]) {
    const result = addReviewPhotos(photos, files);
    setError(result.error);
    if (result.photos.length > photos.length) onChange(result.photos);
  }

  async function handleRemove(photo: ReviewPhoto) {
    const confirmed = await sweetConfirmDialog(
      "Remove this photo?",
      "It will not be in your review.",
      "Remove",
    );
    if (!confirmed) return;

    setError(null);
    onChange(photos.filter((p) => p !== photo));
    addButtonRef.current?.focus(); // the photo's own button is gone
  }

  return (
    <div>
      <Typography level="title-sm" sx={{ mb: 0.75 }}>
        Photos (optional)
      </Typography>
      <PhotoDropZone disabled={locked} onDrop={handleAdd}>
        {photos.length > 0 && (
          <ul className={styles.list}>
            {photos.map((photo, i) => (
              <PhotoPreview
                key={typeof photo === "string" ? photo : `${i}-${photo.name}`}
                photo={photo}
                number={i + 1}
                onRemove={() => handleRemove(photo)}
              />
            ))}
          </ul>
        )}
        {/* Never disabled at 3 photos: the message then says why */}
        <PhotoPicker
          label="Add photos"
          accept={getPhotoAccept(REVIEW_PHOTO)}
          multiple
          disabled={locked}
          buttonRef={addButtonRef}
          onPick={handleAdd}
        />
        <Typography level="body-sm">
          Or drop them here. Up to {MAX_REVIEW_PHOTOS} photos: JPG, PNG, WebP or
          AVIF, up to 5 MB each
        </Typography>
      </PhotoDropZone>
      <FormError message={error} />
    </div>
  );
}

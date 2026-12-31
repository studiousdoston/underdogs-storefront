import Typography from "@mui/joy/Typography";
import { resolveImageUrl } from "@/lib/types/product";
import styles from "./ReviewBody.module.css";

type ReviewBodyProps = {
  text?: string;
  photos: string[];
  photosOf: string; // e.g. "your review", for screen readers
  onOpenPhoto?: (index: number) => void; // without it the photos aren't buttons
};

// The text and the small photos of a written review
export function ReviewBody({
  text,
  photos,
  photosOf,
  onOpenPhoto,
}: ReviewBodyProps) {
  const images = photos.map((photo, i) => (
    <img
      key={photo}
      src={resolveImageUrl(photo)}
      alt={`Photo ${i + 1} of ${photosOf}`}
      className={styles.photo}
    />
  ));

  return (
    <>
      {text && (
        <Typography level="body-md" className={styles.text}>
          {text}
        </Typography>
      )}
      {photos.length > 0 && (
        <div className={styles.photos}>
          {onOpenPhoto
            ? images.map((image, i) => (
                <button
                  key={image.key}
                  type="button"
                  className={styles.photoButton}
                  aria-haspopup="dialog"
                  onClick={() => onOpenPhoto(i)}
                >
                  {image}
                </button>
              ))
            : images}
        </div>
      )}
    </>
  );
}

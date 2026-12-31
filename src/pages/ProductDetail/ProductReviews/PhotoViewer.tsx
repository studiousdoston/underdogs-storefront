import type { KeyboardEvent } from "react";
import IconButton from "@mui/joy/IconButton";
import Modal from "@mui/joy/Modal";
import ModalClose from "@mui/joy/ModalClose";
import ModalDialog from "@mui/joy/ModalDialog";
import Typography from "@mui/joy/Typography";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { resolveImageUrl } from "@/lib/types/product";
import styles from "./PhotoViewer.module.css";

type PhotoViewerProps = {
  photos: string[];
  photosOf: string; // e.g. "the review by Kim", for screen readers
  index: number | null; // the open photo; null: closed
  onChange: (index: number | null) => void;
};

//* One photo big, with next and previous (also the arrow keys). Joy's Modal
//* closes on Escape and a click outside, and gives the focus back
export function PhotoViewer({
  photos,
  photosOf,
  index,
  onChange,
}: PhotoViewerProps) {
  if (photos.length === 0) return null;
  const shown = index ?? 0;
  const hasMore = photos.length > 1;

  // After the last photo comes the first, so no button ever disappears
  function move(step: 1 | -1) {
    if (hasMore) onChange((shown + step + photos.length) % photos.length);
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  }

  return (
    <Modal open={index !== null} onClose={() => onChange(null)}>
      <ModalDialog
        aria-label={`Photos of ${photosOf}`}
        onKeyDown={handleKeyDown}
        sx={{ width: 800, maxWidth: "calc(100vw - 32px)", pt: 6 }}
      >
        <ModalClose aria-label="Close" />
        {/* key: never the last photo while the next one loads */}
        <img
          key={photos[shown]}
          src={resolveImageUrl(photos[shown])}
          alt={`Photo ${shown + 1} of ${photosOf}`}
          className={styles.photo}
        />
        {hasMore && (
          <div className={styles.controls}>
            <IconButton aria-label="Previous photo" onClick={() => move(-1)}>
              <ChevronLeft />
            </IconButton>
            <Typography level="body-sm" role="status">
              {shown + 1} / {photos.length}
            </Typography>
            <IconButton aria-label="Next photo" onClick={() => move(1)}>
              <ChevronRight />
            </IconButton>
          </div>
        )}
      </ModalDialog>
    </Modal>
  );
}

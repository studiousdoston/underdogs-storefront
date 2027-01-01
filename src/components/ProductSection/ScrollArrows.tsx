import type { RefObject } from "react";
import IconButton from "@mui/joy/IconButton";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./ProductSection.module.css";

const SCROLL_STEP = 340; // px, about one card

type ScrollArrowsProps = {
  rowRef: RefObject<HTMLDivElement | null>;
};

export function ScrollArrows({ rowRef }: ScrollArrowsProps) {
  function scroll(distance: number) {
    rowRef.current?.scrollBy({ left: distance, behavior: "smooth" });
  }

  return (
    <div className={styles.arrows}>
      <IconButton
        variant="plain"
        size="sm"
        onClick={() => scroll(-SCROLL_STEP)}
        aria-label="Scroll left"
      >
        <ChevronLeft size={30} />
      </IconButton>
      <IconButton
        variant="plain"
        size="sm"
        onClick={() => scroll(SCROLL_STEP)}
        aria-label="Scroll right"
      >
        <ChevronRight size={30} />
      </IconButton>
    </div>
  );
}

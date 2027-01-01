import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import Button from "@mui/joy/Button";
import type { ProductToReview } from "@/lib/types/review";
import { MyPageSection } from "../MyPageSection";
import { ToReviewRow } from "./ToReviewRow";
import styles from "../MyPageList.module.css";

const SHOWN_FIRST = 3;

type ProductsToReviewProps = {
  items: ProductToReview[]; // at least one
};

// The first 3 products, the others after "Show all"
export function ProductsToReview({ items }: ProductsToReviewProps) {
  const [showAll, setShowAll] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const shown = showAll ? items : items.slice(0, SHOWN_FIRST);

  // Without the long list the button would be far above the screen.
  // flushSync: the list is short before the scrolling starts
  function showLess() {
    flushSync(() => setShowAll(false));
    buttonRef.current?.scrollIntoView({ block: "center" });
  }

  return (
    <MyPageSection title="Products to review">
      <ul className={styles.list}>
        {shown.map((item) => (
          <ToReviewRow key={item.orderItemId} item={item} />
        ))}
      </ul>
      {items.length > SHOWN_FIRST && (
        <Button
          ref={buttonRef}
          size="sm"
          variant="outlined"
          color="neutral"
          aria-expanded={showAll}
          onClick={showAll ? showLess : () => setShowAll(true)}
          sx={{ mt: 2.5 }}
        >
          {showAll ? "Show less" : `Show all (${items.length})`}
        </Button>
      )}
    </MyPageSection>
  );
}

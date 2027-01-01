import type { ComponentType, ReactNode, RefObject } from "react";
import Typography from "@mui/joy/Typography";
import { LoadError } from "@/components/LoadError";
import { ProductCardSkeleton } from "@/components/Loader";
import styles from "./ProductSection.module.css";

const SKELETONS = 4; // as many as fit beside each other

export type SectionStatus = "loading" | "failed" | "empty" | "ready";

type SectionContentProps = {
  rowRef: RefObject<HTMLDivElement | null>;
  status: SectionStatus;
  what: string; // e.g. "best sellers"
  emptyText?: string;
  Skeleton?: ComponentType; // for other cards than products
  onRetry: () => void;
  children: ReactNode;
};

// The cards, or what shows instead of them. A message lies over invisible
// skeletons, which give it the height of the cards
export function SectionContent(props: SectionContentProps) {
  const { rowRef, status, what, emptyText, onRetry, children } = props;
  const { Skeleton = ProductCardSkeleton } = props;

  if (status === "ready")
    return (
      <div ref={rowRef} className={styles.row}>
        {children}
      </div>
    );

  return (
    <div className={styles.stack}>
      <div
        className={`${styles.row} ${status === "loading" ? "" : styles.hidden}`}
        aria-hidden="true"
      >
        {Array.from({ length: SKELETONS }, (_, index) => (
          <Skeleton key={index} />
        ))}
      </div>
      {status === "failed" && <LoadError what={what} onRetry={onRetry} />}
      {status === "empty" && (
        <Typography level="body-md">{emptyText}</Typography>
      )}
    </div>
  );
}

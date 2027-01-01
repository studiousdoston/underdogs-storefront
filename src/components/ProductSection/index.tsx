import { useRef, type ComponentType, type ReactNode } from "react";
import { Link } from "react-router-dom";
import Typography from "@mui/joy/Typography";
import { ListArea } from "@/components/ListArea";
import { useKeptHeight } from "@/lib/useKeptHeight";
import "@/css/globals.css";
import { ScrollArrows } from "./ScrollArrows";
import { SectionContent, type SectionStatus } from "./SectionContent";
import styles from "./ProductSection.module.css";

type ProductSectionProps<T extends string> = {
  id?: string; // for links to this part of the page
  title: string;
  status?: SectionStatus; // without it the cards are already there
  emptyText?: string;
  Skeleton?: ComponentType; // for other cards than products
  onRetry?: () => void;
  // Words beside the title for another list; choice is the one shown
  choices?: (beforeChange: () => void) => ReactNode;
  choice?: T;
  seeAll?: { url: string; label: string }; // label: for screen readers
  children: ReactNode; // the cards
};

// A title and one row of cards to scroll sideways, with the loading, error and
// empty state of the row. The row never gets lower, so the page doesn't jump
export function ProductSection<T extends string>({
  id,
  title,
  status = "ready",
  emptyText,
  Skeleton,
  onRetry,
  choices,
  choice,
  seeAll,
  children,
}: ProductSectionProps<T>) {
  const areaRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const { keepHeight, minHeight } = useKeptHeight(areaRef, true);

  // "Try again" disappears, so the focus needs another place
  function handleRetry() {
    onRetry?.();
    areaRef.current?.focus({ preventScroll: true });
  }

  return (
    <section id={id} tabIndex={id ? -1 : undefined} className={styles.section}>
      <div className={styles.header}>
        <div className={styles.side}>
          <Typography level="h2">{title}</Typography>
          {choices?.(keepHeight)}
        </div>
        <div className={styles.side}>
          {seeAll && (
            <Link
              to={seeAll.url}
              className={`${styles.seeAll} lineUnder`}
              aria-label={seeAll.label}
            >
              See all
            </Link>
          )}
          <ScrollArrows rowRef={rowRef} />
        </div>
      </div>
      <ListArea
        ref={areaRef}
        minHeight={minHeight}
        label={title}
        loading={status === "loading"}
      >
        {/* key: another list starts at its first card */}
        <SectionContent
          key={choice}
          rowRef={rowRef}
          status={status}
          what={title.toLowerCase()}
          emptyText={emptyText}
          Skeleton={Skeleton}
          onRetry={handleRetry}
        >
          {children}
        </SectionContent>
      </ListArea>
    </section>
  );
}

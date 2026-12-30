import type { ReactNode } from "react";
import styles from "./SummaryLayout.module.css";

type SummaryLayoutProps = {
  children: ReactNode; // the left column: address, items...
  summary: ReactNode; // the right column
};

// Main boxes left, summary right (Checkout and order details).
// Summary comes last in the markup, so it is last in the phone's one column
export function SummaryLayout({ children, summary }: SummaryLayoutProps) {
  return (
    <div className={styles.layout}>
      <div className={styles.main}>{children}</div>
      {summary}
    </div>
  );
}

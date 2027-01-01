import type { ReactNode } from "react";
import { selectHasNews } from "@/features/news/newsSlice";
import { useAppSelector } from "@/hooks";
import type { NewsPage } from "@/lib/types/news";
import "@/css/globals.css";
import styles from "./NewsDot.module.css";

type NewsDotProps = {
  label: string; // "My orders"; screen readers hear "My orders, new"
  pages?: NewsPage[]; // without it: a dot for any news
  icon?: ReactNode; // shown instead of the label
};

// The label of a button or link, with a red dot when there is news: over the
// corner of an icon, else after the text. The dot takes no space, so nothing
// moves. The spoken label is one text: from two, "My orders , new" would come
export function NewsDot({ label, pages, icon }: NewsDotProps) {
  const hasNews = useAppSelector((state) => selectHasNews(state, pages));
  const place = icon ? styles.onCorner : styles.afterText;

  return (
    <span className={styles.anchor}>
      <span aria-hidden="true" className={styles.shown}>
        {icon ?? label}
        {hasNews && <span className={`${styles.dot} ${place}`} />}
      </span>
      <span className="visuallyHidden">
        {hasNews ? `${label}, new` : label}
      </span>
    </span>
  );
}

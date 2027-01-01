import type { ReactNode, Ref } from "react";
import styles from "./ListArea.module.css";

type ListAreaProps = {
  ref: Ref<HTMLDivElement>; // ref and minHeight come from useListArea
  minHeight?: number;
  label: string; // e.g. "Orders, page 2"
  loading: boolean;
  className?: string;
  children: ReactNode;
};

// Around one page of a list; scrolling and the focus can go to it
export function ListArea({
  ref,
  minHeight,
  label,
  loading,
  className = "",
  children,
}: ListAreaProps) {
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="group"
      aria-label={label}
      aria-busy={loading}
      className={`${styles.area} ${className}`}
      style={{ minHeight }}
    >
      {children}
    </div>
  );
}

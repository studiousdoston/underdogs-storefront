import type { ReactNode } from "react";
import Typography from "@mui/joy/Typography";
import styles from "./MyPageSection.module.css";

type MyPageSectionProps = {
  title: string;
  note?: string; // small text under the title
  children: ReactNode;
};

// Box with a heading, used by every My Page section
export function MyPageSection({ title, note, children }: MyPageSectionProps) {
  return (
    <section className={styles.box}>
      <div>
        <Typography level="h4" component="h3">
          {title}
        </Typography>
        {note && <Typography level="body-sm">{note}</Typography>}
      </div>
      {children}
    </section>
  );
}

import type { ReactNode } from "react";
import Typography from "@mui/joy/Typography";
import styles from "./TextPage.module.css";

type TextPartProps = {
  heading: string;
  children: ReactNode;
};

export function TextPart({ heading, children }: TextPartProps) {
  return (
    <section className={styles.part}>
      <Typography level="title-lg" component="h3" sx={{ mb: 0.5 }}>
        {heading}
      </Typography>
      {children}
    </section>
  );
}

import type { ReactNode } from "react";
import Typography from "@mui/joy/Typography";
import { Footer } from "@/components/Footer";
import { StoreHeader } from "@/components/StoreHeader";
import styles from "./TitledPage.module.css";

type TitledPageProps = {
  title: string;
  intro?: string; // one line under the title
  children: ReactNode;
};

// A page with a title and its content: header, title, content, footer
export function TitledPage({ title, intro, children }: TitledPageProps) {
  return (
    <>
      <StoreHeader />

      <div className={styles.page}>
        {/* Spacing via sx: Joy's Typography margin beats CSS modules */}
        <Typography level="h2" className={styles.title} sx={{ mb: intro ? 1 : 5 }}>
          {title}
        </Typography>
        {intro && (
          <Typography level="body-lg" sx={{ mb: 5 }}>
            {intro}
          </Typography>
        )}
        {children}
      </div>

      <Footer />
    </>
  );
}

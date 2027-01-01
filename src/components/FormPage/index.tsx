import type { ReactNode } from "react";
import Typography from "@mui/joy/Typography";
import { Footer } from "@/components/Footer";
import { StoreHeader } from "@/components/StoreHeader";
import styles from "./FormPage.module.css";

type FormPageProps = {
  title: string;
  children: ReactNode;
};

// A page with a title and one form: header, title, content, footer
export function FormPage({ title, children }: FormPageProps) {
  return (
    <>
      <StoreHeader />

      <div className={styles.page}>
        {/* Spacing via sx: Joy's Typography margin beats CSS modules */}
        <Typography level="h2" className={styles.title} sx={{ mb: 5 }}>
          {title}
        </Typography>
        {children}
      </div>

      <Footer />
    </>
  );
}

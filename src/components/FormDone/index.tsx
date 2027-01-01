import type { ReactNode } from "react";
import Typography from "@mui/joy/Typography";
import styles from "./FormDone.module.css";

type FormDoneProps = {
  text: string;
  children?: ReactNode; // button links to go on
};

// The form is gone: focus and view go to the message, also for screen readers
function showMessage(message: HTMLElement | null) {
  if (!message) return;
  message.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

// The thank you in place of a form that was sent
export function FormDone({ text, children }: FormDoneProps) {
  return (
    <div className={styles.done}>
      <Typography
        ref={showMessage}
        level="title-lg"
        tabIndex={-1}
        className={styles.message}
      >
        {text}
      </Typography>
      {children && <div className={styles.links}>{children}</div>}
    </div>
  );
}

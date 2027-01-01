import Typography from "@mui/joy/Typography";
import { useAuthModal } from "@/context/AuthModalContext";
import type { Sender } from "./useSender";
import styles from "./AnswerNote.module.css";

type AnswerNoteProps = {
  sender: Sender;
};

// Where the answer will be. Its place stays free during the login check
export function AnswerNote({ sender }: AnswerNoteProps) {
  const { open } = useAuthModal();

  return (
    <Typography level="body-md" component="div" className={styles.note}>
      {sender.kind === "customer" && "You'll find our answer on My Page."}
      {sender.kind === "guest" && (
        <>
          Have an account?{" "}
          <button type="button" className={styles.login} onClick={open}>
            Log in
          </button>
          , and you'll see our answer on My Page.
        </>
      )}
    </Typography>
  );
}

import Typography from "@mui/joy/Typography";
import Button from "@mui/joy/Button";
import { useAuthModal } from "@/context/AuthModalContext";
import styles from "./LoginPrompt.module.css";

type LoginPromptProps = {
  text: string; // why the page needs a login, e.g. "Please log in to see your orders."
};

// Shown to guests once the login check has finished
export function LoginPrompt({ text }: LoginPromptProps) {
  const { open } = useAuthModal();

  return (
    <div className={styles.prompt}>
      <Typography level="body-md">{text}</Typography>
      <Button size="lg" onClick={open}>
        Log In
      </Button>
    </div>
  );
}

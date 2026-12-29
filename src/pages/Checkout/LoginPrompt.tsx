import Typography from "@mui/joy/Typography";
import Button from "@mui/joy/Button";
import { useAuthModal } from "@/context/AuthModalContext";
import styles from "./LoginPrompt.module.css";

// Shown to guests once the login check has finished
export function LoginPrompt() {
  const { open } = useAuthModal();

  return (
    <div className={styles.prompt}>
      <Typography level="body-md">
        Please log in to choose a delivery address and place your order.
      </Typography>
      <Button size="lg" onClick={open}>
        Log In
      </Button>
    </div>
  );
}

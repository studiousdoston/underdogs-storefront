import Typography from "@mui/joy/Typography";
import Button from "@mui/joy/Button";
import styles from "./LoadError.module.css";

type LoadErrorProps = {
  what: string; // e.g. "your addresses"
  onRetry: () => void;
};

// Loading failed; never shown as an empty list
export function LoadError({ what, onRetry }: LoadErrorProps) {
  return (
    <div className={styles.error} role="alert">
      <Typography level="body-md" sx={{ color: "#d32f2f" }}>
        Could not load {what}. Please check your connection and try again.
      </Typography>
      <Button size="lg" onClick={onRetry}>
        Try again
      </Button>
    </div>
  );
}

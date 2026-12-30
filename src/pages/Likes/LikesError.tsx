import Typography from "@mui/joy/Typography";
import Button from "@mui/joy/Button";
import styles from "./LikesState.module.css";

type LikesErrorProps = {
  onRetry: () => void;
};

// Loading failed; never shown as "no likes"
export function LikesError({ onRetry }: LikesErrorProps) {
  return (
    <div className={styles.state} role="alert">
      <Typography level="body-md" sx={{ color: "#d32f2f" }}>
        Could not load your likes. Please check your connection and try again.
      </Typography>
      <Button size="lg" onClick={onRetry}>
        Try again
      </Button>
    </div>
  );
}

import Typography from "@mui/joy/Typography";
import Button from "@mui/joy/Button";
import styles from "./AddressesError.module.css";

type AddressesErrorProps = {
  onRetry: () => void;
};

// Loading failed; never shown as "no saved addresses"
export function AddressesError({ onRetry }: AddressesErrorProps) {
  return (
    <div className={styles.error} role="alert">
      <Typography level="body-md" sx={{ color: "#d32f2f" }}>
        Could not load your addresses. Please check your connection and try
        again.
      </Typography>
      <Button size="lg" onClick={onRetry}>
        Try again
      </Button>
    </div>
  );
}

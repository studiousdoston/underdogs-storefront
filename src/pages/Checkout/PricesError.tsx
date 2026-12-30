import Button from "@mui/joy/Button";
import { FormError } from "@/components/FormError";
import styles from "./PricesError.module.css";

type PricesErrorProps = {
  onRetry: () => void;
};

// The order or the shipping settings could not be loaded, so nothing can be paid
export function PricesError({ onRetry }: PricesErrorProps) {
  return (
    <div className={styles.error}>
      <FormError message="Could not load the current prices." />
      <Button size="sm" variant="outlined" onClick={onRetry}>
        Try again
      </Button>
    </div>
  );
}

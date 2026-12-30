import Button from "@mui/joy/Button";
import { FormError } from "@/components/FormError";
import styles from "./CountriesError.module.css";

type CountriesErrorProps = {
  retrying: boolean;
  onRetry: () => void;
};

// The rest of the form stays usable, and keeps what was typed
export function CountriesError({ retrying, onRetry }: CountriesErrorProps) {
  return (
    <div className={styles.error}>
      <FormError message="Could not load the other countries." />
      <Button size="sm" variant="outlined" loading={retrying} onClick={onRetry}>
        Try again
      </Button>
    </div>
  );
}

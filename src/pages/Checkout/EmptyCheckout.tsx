import { Link } from "react-router-dom";
import Typography from "@mui/joy/Typography";
import Button from "@mui/joy/Button";
import styles from "./EmptyCheckout.module.css";

// Shown when the member has no unpaid order with items
export function EmptyCheckout() {
  return (
    <div className={styles.empty}>
      <Typography level="body-md">Your checkout is empty</Typography>
      <Button component={Link} to="/clothes" size="lg">
        Shop clothes
      </Button>
    </div>
  );
}

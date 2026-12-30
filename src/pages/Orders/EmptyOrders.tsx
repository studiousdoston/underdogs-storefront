import { Link } from "react-router-dom";
import Typography from "@mui/joy/Typography";
import Button from "@mui/joy/Button";
import styles from "./EmptyOrders.module.css";

// Shown when the member has no paid, delivered or cancelled order at all
export function EmptyOrders() {
  return (
    <div className={styles.empty}>
      <Typography level="body-md">You have no orders yet.</Typography>
      <Button component={Link} to="/clothes" size="lg">
        Shop clothes
      </Button>
    </div>
  );
}

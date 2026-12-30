import { Link } from "react-router-dom";
import Typography from "@mui/joy/Typography";
import Button from "@mui/joy/Button";
import styles from "./OrderNotFound.module.css";

// The backend answered 404: a wrong id, or an order of another member
export function OrderNotFound() {
  return (
    <div className={styles.notFound}>
      <Typography level="body-md">We could not find this order.</Typography>
      <Button component={Link} to="/orders" size="lg">
        Go to my orders
      </Button>
    </div>
  );
}

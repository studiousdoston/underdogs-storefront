import { Link } from "react-router-dom";
import Typography from "@mui/joy/Typography";
import Button from "@mui/joy/Button";
import styles from "./LikesState.module.css";

export function EmptyLikes() {
  return (
    <div className={styles.state}>
      <Typography level="body-md">You haven't liked anything yet.</Typography>
      <Button component={Link} to="/clothes" size="lg">
        Shop clothes
      </Button>
    </div>
  );
}

import { Link } from "react-router-dom";
import Typography from "@mui/joy/Typography";
import Button from "@mui/joy/Button";
import styles from "./MessageWithLink.module.css";

type MessageWithLinkProps = {
  text: string;
  to: string;
  linkText: string;
};

// A message in place of the content, with a button to go on
export function MessageWithLink({ text, to, linkText }: MessageWithLinkProps) {
  return (
    <div className={styles.message}>
      <Typography level="body-md">{text}</Typography>
      <Button component={Link} to={to} size="lg">
        {linkText}
      </Button>
    </div>
  );
}

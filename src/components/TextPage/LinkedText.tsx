import { Link } from "react-router-dom";
import Typography from "@mui/joy/Typography";
import type { PageText } from "@/lib/types/textPage";
import styles from "./TextPage.module.css";

type LinkedTextProps = {
  text: PageText;
};

// A text, with the links that stand in it
export function LinkedText({ text }: LinkedTextProps) {
  const pieces = typeof text === "string" ? [text] : text;

  return (
    <Typography level="body-md">
      {pieces.map((piece) =>
        typeof piece === "string" ? (
          piece
        ) : (
          <Link key={piece.url} to={piece.url} className={styles.link}>
            {piece.name}
          </Link>
        ),
      )}
    </Typography>
  );
}

import Typography from "@mui/joy/Typography";
import styles from "./WrittenText.module.css";

type WrittenTextProps = {
  text: string;
  level?: "body-md" | "body-sm";
};

// A text somebody wrote, with its line breaks
export function WrittenText({ text, level = "body-md" }: WrittenTextProps) {
  return (
    <Typography level={level} className={styles.text}>
      {text}
    </Typography>
  );
}

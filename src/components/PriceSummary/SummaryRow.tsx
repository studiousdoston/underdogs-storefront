import Typography from "@mui/joy/Typography";
import styles from "./SummaryRow.module.css";

type SummaryRowProps = {
  label: string;
  value: string;
  strong?: boolean;
  color?: string; // via sx, because Joy's Typography color beats CSS modules
};

//* One label / value line; strong rows use the bigger title style
export function SummaryRow({
  label,
  value,
  strong = false,
  color,
}: SummaryRowProps) {
  const level = strong ? "title-md" : "body-md";
  const sx = color ? { color } : undefined;
  return (
    <div className={styles.row}>
      <Typography level={level} sx={sx}>
        {label}
      </Typography>
      <Typography level={level} sx={sx}>
        {value}
      </Typography>
    </div>
  );
}

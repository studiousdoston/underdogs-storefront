import Typography from "@mui/joy/Typography";
import { READABLE_FONT } from "@/theme";

type FormErrorProps = {
  message: string | null; // nothing is shown for null
};

// Red error text inside a form; read out by screen readers when it appears
export function FormError({ message }: FormErrorProps) {
  if (!message) return null;

  return (
    <Typography
      level="body-sm"
      role="alert"
      sx={{ color: "#d32f2f", fontFamily: READABLE_FONT }}
    >
      {message}
    </Typography>
  );
}

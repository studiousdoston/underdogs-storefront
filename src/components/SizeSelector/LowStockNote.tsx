import Typography from "@mui/joy/Typography";

const LOW_STOCK_LIMIT = 5;

type LowStockNoteProps = {
  stock: number; // of the chosen size; 0 when none is chosen
};

//* "Only 3 left". Always in the page, so screen readers announce a new text
export function LowStockNote({ stock }: LowStockNoteProps) {
  const isLow = stock > 0 && stock <= LOW_STOCK_LIMIT;

  return (
    <Typography
      level="body-sm"
      color="danger"
      role="status"
      sx={{ mt: 1, minHeight: "1.5em" }}
    >
      {isLow && `Only ${stock} left`}
    </Typography>
  );
}

import Typography from "@mui/joy/Typography";
import { formatMoney } from "@/lib/utils/price";

type FreeShippingNoteProps = {
  amountLeft: number; // 0 once free shipping is reached
};

// Based on the price after discounts, like the backend's shipping fee
export function FreeShippingNote({ amountLeft }: FreeShippingNoteProps) {
  return (
    <Typography level="body-sm" sx={{ color: "#666", mt: 0.5 }}>
      {amountLeft > 0
        ? `Add ${formatMoney(amountLeft)} more for free shipping in Korea`
        : "Free shipping in Korea!"}
    </Typography>
  );
}

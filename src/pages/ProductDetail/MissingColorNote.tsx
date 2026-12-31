import { Link } from "react-router-dom";
import Typography from "@mui/joy/Typography";
import type { ProductColor } from "@/lib/enums/product.enum";
import { getColorName } from "@/lib/utils/color";

type MissingColorNoteProps = {
  color: ProductColor; // asked for in the address, but the product has it no more
  shopUrl: string;
};

// The page shows the first color instead, so it says why
export function MissingColorNote({ color, shopUrl }: MissingColorNoteProps) {
  return (
    <Typography level="body-sm" color="danger" role="status" sx={{ mt: 3 }}>
      This product is no longer available in {getColorName(color)}.{" "}
      <Link to={shopUrl} style={{ color: "inherit" }}>
        Go to the shop
      </Link>
    </Typography>
  );
}

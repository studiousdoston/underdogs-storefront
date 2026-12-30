import Chip from "@mui/joy/Chip";
import type { ColorPaletteProp } from "@mui/joy/styles";
import { OrderStatus } from "@/lib/enums/order.enum";
import {
  ORDER_STATUS_NAMES,
  type HistoryStatus,
} from "@/lib/utils/orderHistory";
import { READABLE_FONT } from "@/theme";

// Joy palette: primary is blue, success green, neutral grey
const STATUS_COLORS: Record<HistoryStatus, ColorPaletteProp> = {
  [OrderStatus.PAID]: "primary",
  [OrderStatus.DELIVERED]: "success",
  [OrderStatus.CANCELLED]: "neutral",
};

type OrderStatusLabelProps = {
  status: HistoryStatus;
};

export function OrderStatusLabel({ status }: OrderStatusLabelProps) {
  return (
    <Chip
      size="sm"
      variant="soft"
      color={STATUS_COLORS[status]}
      sx={{ fontFamily: READABLE_FONT }}
    >
      {ORDER_STATUS_NAMES[status]}
    </Chip>
  );
}

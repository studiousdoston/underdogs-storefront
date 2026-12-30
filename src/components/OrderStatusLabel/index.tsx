import Chip from "@mui/joy/Chip";
import type { ColorPaletteProp } from "@mui/joy/styles";
import { OrderStatus } from "@/lib/enums/order.enum";
import {
  ORDER_STATUS_NAMES,
  type HistoryStatus,
} from "@/lib/utils/orderHistory";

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
    >
      {ORDER_STATUS_NAMES[status]}
    </Chip>
  );
}

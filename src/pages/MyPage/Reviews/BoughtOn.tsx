import Typography from "@mui/joy/Typography";
import { OrderLink } from "@/components/OrderLink";
import type { ProductToReview } from "@/lib/types/review";
import { formatDate } from "@/lib/utils/date";

type BoughtOnProps = {
  order: ProductToReview["order"];
};

// "Bought on 27 December 2026 · Order #A1B2C3"
export function BoughtOn({ order }: BoughtOnProps) {
  return (
    <Typography level="body-sm">
      Bought on {formatDate(order.date)} ·{" "}
      <OrderLink orderId={order._id} />
    </Typography>
  );
}

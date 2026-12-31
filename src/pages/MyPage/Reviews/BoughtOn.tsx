import { Link } from "react-router-dom";
import Typography from "@mui/joy/Typography";
import type { ProductToReview } from "@/lib/types/review";
import { formatDate } from "@/lib/utils/date";
import { getOrderNumber } from "@/lib/utils/orderHistory";
import { getOrderUrl } from "@/lib/utils/orderUrl";
import styles from "./Reviews.module.css";

type BoughtOnProps = {
  order: ProductToReview["order"];
};

// "Bought on 27 December 2026 · Order #A1B2C3"
export function BoughtOn({ order }: BoughtOnProps) {
  return (
    <Typography level="body-sm">
      Bought on {formatDate(order.date)} ·{" "}
      <Link to={getOrderUrl(order._id)} className={styles.orderLink}>
        Order #{getOrderNumber(order)}
      </Link>
    </Typography>
  );
}

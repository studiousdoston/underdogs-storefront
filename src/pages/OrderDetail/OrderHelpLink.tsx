import { Link } from "react-router-dom";
import Typography from "@mui/joy/Typography";
import type { OrderDto } from "@/services/OrderService";
import { MessageTopic } from "@/lib/enums/message.enum";
import { getContactUrl } from "@/lib/utils/contactUrl";
import { isInOrderHistory } from "@/lib/utils/orderHistory";
import styles from "./OrderHelpLink.module.css";

type OrderHelpLinkProps = {
  order: OrderDto;
};

// Opens the contact form with this order chosen. Without the order if it was
// never paid: the backend takes no message about it
export function OrderHelpLink({ order }: OrderHelpLinkProps) {
  const orderId = isInOrderHistory(order) ? order._id : undefined;

  return (
    <Typography level="body-sm" sx={{ mt: 2 }}>
      <Link
        to={getContactUrl(MessageTopic.ORDER, orderId)}
        className={styles.link}
      >
        Need help with this order?
      </Link>
    </Typography>
  );
}

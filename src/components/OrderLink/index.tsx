import { Link } from "react-router-dom";
import { getOrderNumber } from "@/lib/utils/orderHistory";
import { getOrderUrl } from "@/lib/utils/orderUrl";
import styles from "./OrderLink.module.css";

type OrderLinkProps = {
  orderId: string;
};

// "Order #A1B2C3"
export function OrderLink({ orderId }: OrderLinkProps) {
  return (
    <Link to={getOrderUrl(orderId)} className={styles.link}>
      Order #{getOrderNumber({ _id: orderId })}
    </Link>
  );
}

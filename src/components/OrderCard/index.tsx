import Typography from "@mui/joy/Typography";
import Button from "@mui/joy/Button";
import styles from "./OrderCard.module.css";
import { sweetConfirmDialog } from "@/lib/sweetAlert";
import { OrderStatus } from "@/lib/enums/order.enum";

const DISCOUNT_THRESHOLD = 100;
const DISCOUNT_RATE = 0.05;

type OrderCardProps = {
  orderId: string;
  items: { name: string; price: number; quantity: number }[];
  productTotal: number;
  delivery: number;
  status: "IN_CART" | "PAID" | "DELIVERED" | "CANCELLED";
  onCancel: (orderId: string) => void;
  onPay: (orderId: string) => void;
};

export function OrderCard({
  orderId,
  items,
  productTotal,
  delivery,
  status,
  onCancel,
  onPay,
}: OrderCardProps) {
  async function handleCancelClick() {
    const confirmed = await sweetConfirmDialog(
      "Cancel this order?",
      "This will permanently remove the ordered products. This cannot be undone.",
      "Yes, cancel it",
    );
    if (confirmed) onCancel(orderId);
  }

  const hasDiscount = productTotal > DISCOUNT_THRESHOLD;
  const discountAmount = hasDiscount ? productTotal * DISCOUNT_RATE : 0;
  const grandTotal = productTotal - discountAmount + delivery;

  return (
    <div className={styles.card}>
      <Typography level="title-sm" className={styles.label}>
        Ordered products:
      </Typography>

      {items.map((item) => (
        <div key={item.name} className={styles.row}>
          <span className={styles.name}>{item.name}</span>
          <span className={styles.lineMath}>
            ${item.price.toFixed(2)} × {item.quantity} ={" "}
            <span className={styles.lineTotal}>
              ${(item.price * item.quantity).toFixed(2)}
            </span>
          </span>
        </div>
      ))}

      <div className={styles.footer}>
        <div className={styles.summary}>
          <span>Product price ${productTotal.toFixed(2)}</span>
          {hasDiscount && (
            <span className={styles.discount}>
              − Discount (5%) ${discountAmount.toFixed(2)}
            </span>
          )}
          <span>+ Delivery ${delivery.toFixed(2)}</span>
          <span className={styles.grandTotal}>
            = Total ${grandTotal.toFixed(2)}
          </span>
        </div>

        {status === OrderStatus.IN_CART && (
          <div className={styles.actions}>
            <Button
              variant="soft"
              color="danger"
              className={styles.cancel}
              onClick={handleCancelClick}
            >
              Cancel
            </Button>
            <Button
              variant="solid"
              color="primary"
              className={styles.pay}
              onClick={() => onPay(orderId)}
            >
              Pay
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

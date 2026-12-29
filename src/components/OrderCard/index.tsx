import Typography from "@mui/joy/Typography";
import Button from "@mui/joy/Button";
import { Link } from "react-router-dom";
import styles from "./OrderCard.module.css";
import { sweetConfirmDialog } from "@/lib/sweetAlert";
import { OrderStatus } from "@/lib/enums/order.enum";
import type { OrderItemDto } from "@/services/OrderService";
import { getOrderOriginalTotal } from "@/lib/utils/orderTotals";
import { PriceSummary } from "../PriceSummary";
import { OrderItemRow } from "../OrderItemRow";

type OrderCardProps = {
  orderId: string;
  items: OrderItemDto[];
  orderTotal: number; // saved by the backend: products after discounts
  delivery: number; // saved by the backend: shipping fee
  status: "IN_CART" | "PAID" | "DELIVERED" | "CANCELLED";
  onCancel: (orderId: string) => void;
};

export function OrderCard({
  orderId,
  items,
  orderTotal,
  delivery,
  status,
  onCancel,
}: OrderCardProps) {
  async function handleCancelClick() {
    const confirmed = await sweetConfirmDialog(
      "Cancel this order?",
      "This will permanently remove the ordered products. This cannot be undone.",
      "Yes, cancel it",
    );
    if (confirmed) onCancel(orderId);
  }

  return (
    <div className={styles.card}>
      <Typography level="title-sm" className={styles.label}>
        Ordered products:
      </Typography>

      {items.map((item) => (
        <OrderItemRow key={item._id} item={item} />
      ))}

      <div className={styles.footer}>
        {/* Saved backend totals, so the amount shown is the amount to pay */}
        <div className={styles.summary}>
          <PriceSummary
            products={getOrderOriginalTotal(items)}
            productsAfterDiscount={orderTotal}
            shipping={delivery}
          />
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
            {/* Paying needs a delivery address, which is chosen on Checkout */}
            <Button
              component={Link}
              to="/checkout"
              variant="solid"
              color="primary"
              className={styles.checkout}
            >
              Continue to checkout
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

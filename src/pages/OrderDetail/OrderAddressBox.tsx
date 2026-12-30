import Typography from "@mui/joy/Typography";
import type { OrderAddressDto } from "@/services/OrderService";
import { AddressText } from "@/components/AddressText";
import styles from "./OrderAddressBox.module.css";

type OrderAddressBoxProps = {
  address?: OrderAddressDto; // the copy saved on the order, not a current address
};

export function OrderAddressBox({ address }: OrderAddressBoxProps) {
  return (
    <section className={styles.box}>
      <Typography level="title-lg" sx={{ mb: 2 }}>
        Delivery address
      </Typography>
      {address ? (
        <AddressText address={address} />
      ) : (
        <Typography level="body-sm">
          No address was saved for this order.
        </Typography>
      )}
    </section>
  );
}

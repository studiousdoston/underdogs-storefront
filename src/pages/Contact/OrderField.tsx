import { FormField } from "@/components/FormField";
import type { ContactErrors } from "@/lib/types/message";
import { OrderSelect } from "./OrderSelect";
import type { Sender } from "./useSender";

type OrderFieldProps = {
  sender: Sender;
  orderId: string | null;
  orderNumber: string;
  errors: ContactErrors;
  onOrderChange: (orderId: string) => void;
  onNumberChange: (orderNumber: string) => void;
};

// A customer chooses an order, a guest can type a number. During the login
// check an empty field keeps the place
export function OrderField({
  sender,
  orderId,
  orderNumber,
  errors,
  onOrderChange,
  onNumberChange,
}: OrderFieldProps) {
  if (sender.kind === "customer") {
    return (
      <OrderSelect
        value={orderId}
        error={errors.order}
        onChange={onOrderChange}
      />
    );
  }
  const isGuest = sender.kind === "guest";
  return (
    <FormField
      label={isGuest ? "Order number (optional)" : "Order"}
      value={isGuest ? orderNumber : ""}
      onChange={onNumberChange}
      disabled={!isGuest}
      error={isGuest ? errors.orderNumber : null}
      inputProps={{ autoComplete: "off" }}
    />
  );
}

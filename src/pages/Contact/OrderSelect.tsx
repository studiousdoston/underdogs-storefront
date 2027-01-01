import { LoadError } from "@/components/LoadError";
import { SelectField, type SelectOption } from "@/components/SelectField";
import { ORDER_NOT_FOUND } from "@/lib/utils/contactForm";
import { formatOrderChoice, getOrderNumber } from "@/lib/utils/orderHistory";
import { useOrderChoices } from "./useOrderChoices";

type OrderSelectProps = {
  value: string | null;
  error?: string;
  onChange: (orderId: string) => void; // "" = no special order
};

const NO_ORDER: SelectOption = { value: "", name: "No special order" };

// The newest orders of the customer, and the one from the address. That one is
// shown by its number until the list is there
export function OrderSelect({ value, error, onChange }: OrderSelectProps) {
  const { orders, loading, failed, isMissing, retry } = useOrderChoices(value);
  const isListed = orders.some(({ _id }) => _id === value);
  const options = orders.map((order) => ({
    value: order._id,
    name: formatOrderChoice(order),
  }));
  if (value && !isListed) {
    options.unshift({ value, name: `#${getOrderNumber({ _id: value })}` });
  }

  return (
    <>
      <SelectField
        label="Order"
        value={value ?? NO_ORDER.value}
        options={[NO_ORDER, ...options]}
        disabled={loading}
        error={error ?? (isMissing ? ORDER_NOT_FOUND : null)}
        onChange={onChange}
      />
      {failed && <LoadError what="your orders" onRetry={retry} />}
    </>
  );
}

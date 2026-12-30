import Button from "@mui/joy/Button";
import { OrderStatus } from "@/lib/enums/order.enum";
import { ORDER_STATUS_NAMES, type OrderFilter } from "@/lib/utils/orderHistory";
import styles from "./OrderFilters.module.css";

const FILTERS: { value: OrderFilter; label: string }[] = [
  { value: "ALL", label: "All" },
  { value: OrderStatus.PAID, label: ORDER_STATUS_NAMES[OrderStatus.PAID] },
  {
    value: OrderStatus.DELIVERED,
    label: ORDER_STATUS_NAMES[OrderStatus.DELIVERED],
  },
  {
    value: OrderStatus.CANCELLED,
    label: ORDER_STATUS_NAMES[OrderStatus.CANCELLED],
  },
];

type OrderFiltersProps = {
  value: OrderFilter;
  onChange: (filter: OrderFilter) => void;
};

// One button per status; the chosen one is solid
export function OrderFilters({ value, onChange }: OrderFiltersProps) {
  return (
    <div className={styles.filters} role="group" aria-label="Filter orders">
      {FILTERS.map((f) => (
        <Button
          key={f.value}
          size="sm"
          variant={f.value === value ? "solid" : "outlined"}
          color="neutral"
          aria-pressed={f.value === value}
          onClick={() => onChange(f.value)}
        >
          {f.label}
        </Button>
      ))}
    </div>
  );
}

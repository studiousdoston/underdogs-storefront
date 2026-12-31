import Button from "@mui/joy/Button";
import { ORDER_FILTERS, type OrderFilter } from "@/lib/utils/orderFilter";
import { ORDER_STATUS_NAMES } from "@/lib/utils/orderHistory";
import styles from "./OrderFilters.module.css";

function getLabel(filter: OrderFilter): string {
  return filter === "ALL" ? "All" : ORDER_STATUS_NAMES[filter];
}

type OrderFiltersProps = {
  value: OrderFilter;
  onChange: (filter: OrderFilter) => void;
};

// One button per status; the chosen one is solid
export function OrderFilters({ value, onChange }: OrderFiltersProps) {
  return (
    <div className={styles.filters} role="group" aria-label="Filter orders">
      {ORDER_FILTERS.map((filter) => (
        <Button
          key={filter}
          size="sm"
          variant={filter === value ? "solid" : "outlined"}
          color="neutral"
          aria-pressed={filter === value}
          onClick={() => onChange(filter)}
        >
          {getLabel(filter)}
        </Button>
      ))}
    </div>
  );
}

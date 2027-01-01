import { FilterButtons } from "@/components/FilterButtons";
import { ORDER_FILTERS, type OrderFilter } from "@/lib/utils/orderFilter";
import { ORDER_STATUS_NAMES } from "@/lib/utils/orderHistory";

const OPTIONS = ORDER_FILTERS.map((value) => ({
  value,
  name: value === "ALL" ? "All" : ORDER_STATUS_NAMES[value],
}));

type OrderFiltersProps = {
  value: OrderFilter;
  onChange: (filter: OrderFilter) => void;
};

export function OrderFilters({ value, onChange }: OrderFiltersProps) {
  return (
    <FilterButtons
      label="Filter orders"
      options={OPTIONS}
      value={value}
      onChange={onChange}
    />
  );
}

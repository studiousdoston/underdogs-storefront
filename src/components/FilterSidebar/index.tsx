import Checkbox from "@mui/joy/Checkbox";
import { FilterButtons } from "@/components/FilterButtons";
import type { Person } from "@/lib/types/catalog";
import { getCategoryName } from "@/lib/utils/category";
import {
  PRODUCT_SORTS,
  SORT_NAMES,
  type ShopFilters,
} from "@/lib/utils/shopFilters";
import { FilterSection } from "./FilterSection";
import styles from "./FilterSidebar.module.css";

const PERSON_OPTIONS: { value: Person | "all"; name: string }[] = [
  { value: "all", name: "All" },
  { value: "men", name: "Men" },
  { value: "women", name: "Women" },
];

const SORT_OPTIONS = PRODUCT_SORTS.map((value) => ({
  value,
  name: SORT_NAMES[value],
}));

type FilterSidebarProps = {
  filters: ShopFilters;
  choices: { categories: string[]; hasSale: boolean };
  hasPersonFilter: boolean;
  onChange: (changes: Partial<ShopFilters>) => void;
};

export function FilterSidebar({
  filters,
  choices: { categories, hasSale },
  hasPersonFilter,
  onChange,
}: FilterSidebarProps) {
  const categoryOptions = [
    { value: null, name: "All" },
    ...categories.map((value) => ({ value, name: getCategoryName(value) })),
  ];

  return (
    <aside className={styles.sidebar} aria-label="Filters">
      {hasPersonFilter && (
        <FilterButtons
          label="Made for"
          options={PERSON_OPTIONS}
          value={filters.person ?? "all"}
          onChange={(value) =>
            onChange({ person: value === "all" ? null : value })
          }
        />
      )}
      <FilterSection
        title="Sort by"
        options={SORT_OPTIONS}
        value={filters.sort}
        onChange={(sort) => onChange({ sort })}
      />
      {categories.length > 0 && (
        <FilterSection<string | null>
          title="Product type"
          options={categoryOptions}
          value={filters.category}
          onChange={(category) => onChange({ category })}
        />
      )}
      {hasSale && (
        <Checkbox
          label="Only sale"
          checked={filters.onlySale}
          onChange={(event) => onChange({ onlySale: event.target.checked })}
        />
      )}
    </aside>
  );
}

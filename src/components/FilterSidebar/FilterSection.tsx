import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import Typography from "@mui/joy/Typography";
import { FilterOptions, type FilterOptionsProps } from "./FilterOptions";
import styles from "./FilterSidebar.module.css";

type FilterSectionProps<T> = FilterOptionsProps<T> & {
  title: string;
};

// Like the media queries of pages that put their columns below each other
function isPhone(): boolean {
  return window.matchMedia("(max-width: 860px)").matches;
}

// A button that opens and closes its list; closed it shows the choice:
// "Product type: Leggings". Starts open, on a phone closed
export function FilterSection<T extends string | null>({
  title,
  options,
  value,
  onChange,
}: FilterSectionProps<T>) {
  const [isOpen, setIsOpen] = useState(() => !isPhone());
  const listId = useId();
  const chosen = options.find((option) => option.value === value);

  return (
    <div>
      <Typography level="title-md" component="h2">
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={isOpen}
          aria-controls={listId}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? title : `${title}: ${chosen?.name}`}
          <ChevronDown
            size={18}
            aria-hidden
            className={`${styles.arrow} ${isOpen ? styles.open : ""}`}
          />
        </button>
      </Typography>
      <FilterOptions
        id={listId}
        hidden={!isOpen}
        options={options}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}

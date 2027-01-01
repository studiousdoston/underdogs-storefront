import { FilterOption } from "./FilterOption";
import styles from "./FilterSidebar.module.css";

export type FilterOptionsProps<T> = {
  id?: string;
  hidden?: boolean;
  options: { value: T; name: string }[];
  value: T;
  onChange: (value: T) => void;
};

// The choices below each other; the chosen one is underlined
export function FilterOptions<T extends string | null>({
  id,
  hidden,
  options,
  value,
  onChange,
}: FilterOptionsProps<T>) {
  return (
    <ul id={id} className={styles.options} hidden={hidden}>
      {options.map((option) => (
        <FilterOption
          key={option.name}
          name={option.name}
          isChosen={option.value === value}
          onChoose={() => onChange(option.value)}
        />
      ))}
    </ul>
  );
}

import Button from "@mui/joy/Button";
import styles from "./FilterButtons.module.css";

type FilterButtonsProps<T extends string> = {
  label: string; // for screen readers
  options: { value: T; name: string }[];
  value: T;
  onChange: (value: T) => void;
};

// One button per choice; the chosen one is solid
export function FilterButtons<T extends string>({
  label,
  options,
  value,
  onChange,
}: FilterButtonsProps<T>) {
  return (
    <div className={styles.filters} role="group" aria-label={label}>
      {options.map((option) => (
        <Button
          key={option.value}
          size="sm"
          variant={option.value === value ? "solid" : "outlined"}
          color="neutral"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.name}
        </Button>
      ))}
    </div>
  );
}

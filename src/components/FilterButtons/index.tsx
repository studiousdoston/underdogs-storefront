import { ChoiceButton } from "./ChoiceButton";
import { ChoiceWord } from "./ChoiceWord";
import styles from "./FilterButtons.module.css";

export type FilterOption<T extends string> = {
  value: T;
  name: string;
  isWaiting?: boolean; // keeps its place, but is not shown yet
};

type FilterButtonsProps<T extends string> = {
  label: string; // for screen readers
  options: FilterOption<T>[];
  value: T;
  onChange: (value: T) => void;
  variant?: "buttons" | "words"; // words: quiet text beside a title
};

// One button per choice; the chosen one is solid, or has a line under its word
export function FilterButtons<T extends string>({
  label,
  options,
  value,
  onChange,
  variant = "buttons",
}: FilterButtonsProps<T>) {
  const Choice = variant === "words" ? ChoiceWord : ChoiceButton;

  return (
    <div
      className={`${styles.filters} ${styles[variant]}`}
      role="group"
      aria-label={label}
    >
      {options.map((option) => (
        <Choice
          key={option.value}
          name={option.name}
          isChosen={option.value === value}
          isWaiting={option.isWaiting}
          onClick={() => onChange(option.value)}
        />
      ))}
    </div>
  );
}

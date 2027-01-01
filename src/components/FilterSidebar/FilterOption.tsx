import styles from "./FilterSidebar.module.css";

type FilterOptionProps = {
  name: string;
  isChosen: boolean;
  onChoose: () => void;
};

export function FilterOption({ name, isChosen, onChoose }: FilterOptionProps) {
  return (
    <li>
      <button
        type="button"
        className={`${styles.option} ${isChosen ? styles.active : ""}`}
        aria-pressed={isChosen}
        onClick={onChoose}
      >
        {name}
      </button>
    </li>
  );
}

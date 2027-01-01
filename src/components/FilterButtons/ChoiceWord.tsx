import "@/css/globals.css";
import type { ChoiceProps } from "./ChoiceButton";
import styles from "./FilterButtons.module.css";

// A quiet word with a line under the chosen one
export function ChoiceWord(props: ChoiceProps) {
  const { name, isChosen, isWaiting, onClick } = props;
  const chosen = isChosen ? `lineShown ${styles.chosen}` : "";
  const waiting = isWaiting ? styles.waiting : "";

  return (
    <button
      type="button"
      className={`${styles.word} lineUnder ${chosen} ${waiting}`}
      aria-pressed={isChosen}
      onClick={onClick}
    >
      {name}
    </button>
  );
}

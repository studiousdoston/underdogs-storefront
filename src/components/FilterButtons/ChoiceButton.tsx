import Button from "@mui/joy/Button";
import styles from "./FilterButtons.module.css";

export type ChoiceProps = {
  name: string;
  isChosen: boolean;
  isWaiting?: boolean;
  onClick: () => void;
};

export function ChoiceButton(props: ChoiceProps) {
  const { name, isChosen, isWaiting, onClick } = props;

  return (
    <Button
      size="sm"
      variant={isChosen ? "solid" : "outlined"}
      color="neutral"
      className={isWaiting ? styles.waiting : undefined}
      aria-pressed={isChosen}
      onClick={onClick}
    >
      {name}
    </Button>
  );
}

import Button from "@mui/joy/Button";
import styles from "./ProductDetail.module.css";

type AddToCartButtonProps = {
  isSoldOut: boolean; // every size of the chosen color
  hasSize: boolean;
  onAdd: () => void;
};

function getButtonText(isSoldOut: boolean, hasSize: boolean): string {
  if (isSoldOut) return "Sold out";
  return hasSize ? "Add to cart" : "Choose a size";
}

export function AddToCartButton({
  isSoldOut,
  hasSize,
  onAdd,
}: AddToCartButtonProps) {
  return (
    <Button
      size="lg"
      className={styles.addToCart}
      disabled={isSoldOut || !hasSize}
      onClick={onAdd}
    >
      {getButtonText(isSoldOut, hasSize)}
    </Button>
  );
}

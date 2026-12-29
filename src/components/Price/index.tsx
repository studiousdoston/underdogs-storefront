import Typography, { type TypographyProps } from "@mui/joy/Typography";
import { getDiscountedPrice } from "@/lib/types/product";
import styles from "./Price.module.css";

type PriceProps = {
  price: number;
  discount?: number;
} & Pick<TypographyProps, "level" | "fontWeight" | "className">;

export function Price({ price, discount = 0, ...typographyProps }: PriceProps) {
  if (discount <= 0) {
    return <Typography {...typographyProps}>${price.toFixed(2)}</Typography>;
  }

  // Old price crossed out, then the final price
  return (
    <Typography {...typographyProps}>
      <s className={styles.original}>${price.toFixed(2)}</s>
      <span className={styles.final}>
        ${getDiscountedPrice(price, discount).toFixed(2)}
      </span>
    </Typography>
  );
}

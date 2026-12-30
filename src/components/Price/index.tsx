import Typography, { type TypographyProps } from "@mui/joy/Typography";
import { getDiscountedPrice } from "@/lib/types/product";
import { formatMoney } from "@/lib/utils/price";
import styles from "./Price.module.css";

type PriceProps = {
  price: number;
  discount?: number;
} & Pick<TypographyProps, "level" | "fontWeight" | "className" | "sx">;

export function Price({ price, discount = 0, ...typographyProps }: PriceProps) {
  if (discount <= 0) {
    return <Typography {...typographyProps}>{formatMoney(price)}</Typography>;
  }

  // Old price crossed out, then the final price
  return (
    <Typography {...typographyProps}>
      <s className={styles.original}>{formatMoney(price)}</s>
      <span className={styles.final}>
        {formatMoney(getDiscountedPrice(price, discount))}
      </span>
    </Typography>
  );
}

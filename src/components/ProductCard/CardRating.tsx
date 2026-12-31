import Typography from "@mui/joy/Typography";
import { Stars } from "@/components/Stars";
import styles from "./ProductCard.module.css";

type CardRatingProps = {
  rating: number;
  count: number;
};

//* ★★★★★ (12); without reviews an empty row of the same height, so the cards
//* in a row line up
export function CardRating({ rating, count }: CardRatingProps) {
  if (count === 0) return <div className={styles.rating} />;

  return (
    <div className={styles.rating}>
      <Stars rating={rating} size={14} />
      <Typography level="body-xs">({count})</Typography>
    </div>
  );
}

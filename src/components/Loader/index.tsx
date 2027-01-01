import { AspectRatio, Card, Skeleton } from "@mui/joy";
import cardStyles from "./Loader.module.css";

// As high as a ProductCard with a name of one line, so the page doesn't jump
export function ProductCardSkeleton() {
  return (
    <Card variant="plain" className={cardStyles.card}>
      <AspectRatio ratio="3/4">
        <Skeleton variant="rectangular" />
      </AspectRatio>
      <div className={cardStyles.colors} />
      <Skeleton variant="text" level="body-sm" />
      <Skeleton variant="text" level="body-md" width="40%" />
      <div className={cardStyles.rating} />
    </Card>
  );
}

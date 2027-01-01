import { AspectRatio, Card, Skeleton } from "@mui/joy";
import cardStyles from "./Loader.module.css";

// As high as a CollabCard: only a photo and a name
export function CollabCardSkeleton() {
  return (
    <Card variant="plain" className={cardStyles.card}>
      <AspectRatio ratio="3/4">
        <Skeleton variant="rectangular" />
      </AspectRatio>
      <Skeleton variant="text" level="body-sm" />
    </Card>
  );
}

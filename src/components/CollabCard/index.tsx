import Card from "@mui/joy/Card";
import AspectRatio from "@mui/joy/AspectRatio";
import Typography from "@mui/joy/Typography";
import { resolveImageUrl } from "@/lib/types/product";
import styles from "./CollabCard.module.css";

export type CollabCardProps = {
  imageUrl?: string;
  name: string;
};

export function CollabCard({ imageUrl, name }: CollabCardProps) {
  return (
    <Card variant="plain" className={styles.card}>
      <AspectRatio ratio="3/4">
        <img src={resolveImageUrl(imageUrl)} alt={name} />
      </AspectRatio>

      <Typography level="body-sm" className={styles.name}>
        {name}
      </Typography>
    </Card>
  );
}

import { Link } from "react-router-dom";
import Typography from "@mui/joy/Typography";
import { OptionalPhoto } from "@/components/OptionalPhoto";
import "@/css/globals.css";
import styles from "./ShopPhotos.module.css";

type ShopPhotoProps = {
  text: string;
  url: string;
  photo: string; // in public/; without it the dark background stays
  isWaiting: boolean;
};

export function ShopPhoto({ text, url, photo, isWaiting }: ShopPhotoProps) {
  return (
    <Link
      to={url}
      className={`darkBottom ${styles.link} ${isWaiting ? styles.waiting : ""}`}
    >
      <OptionalPhoto src={photo} className={styles.photo} />
      <Typography
        level="h2"
        component="span"
        className={styles.text}
        sx={{ color: "white" }}
      >
        {text}
      </Typography>
    </Link>
  );
}

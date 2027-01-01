import { useState } from "react";
import Typography from "@mui/joy/Typography";
import styles from "./PageIntro.module.css";
import "../../css/globals.css";

// Photos that could not be loaded, so the next visit keeps no space for them
const missingPhotos = new Set<string>();

type PageIntroProps = {
  title: string;
  description: string;
  imageUrl: string; // a photo that is missing takes no space
};

export function PageIntro(props: PageIntroProps) {
  const { title, description, imageUrl } = props;
  const [hasPhoto, setHasPhoto] = useState(!missingPhotos.has(imageUrl));

  function handleMissing() {
    missingPhotos.add(imageUrl);
    setHasPhoto(false);
  }

  return (
    <section className={styles.intro}>
      <Typography level="h3" className={styles.title}>
        {title}
      </Typography>
      <Typography
        level="body-md"
        className={styles.description}
        sx={{ fontSize: 15 }}
      >
        {description}
      </Typography>
      {hasPhoto && (
        <img
          src={imageUrl}
          alt=""
          className={styles.image}
          onError={handleMissing}
        />
      )}
    </section>
  );
}

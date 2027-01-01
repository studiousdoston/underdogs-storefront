import Typography from "@mui/joy/Typography";
import { OptionalPhoto } from "@/components/OptionalPhoto";
import styles from "./PageIntro.module.css";
import "../../css/globals.css";

type PageIntroProps = {
  title: string;
  description: string;
  imageUrl: string; // a photo that is missing takes no space
};

export function PageIntro(props: PageIntroProps) {
  const { title, description, imageUrl } = props;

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
      <OptionalPhoto src={imageUrl} className={styles.image} />
    </section>
  );
}

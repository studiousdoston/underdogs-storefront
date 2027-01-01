import Typography from "@mui/joy/Typography";
import type { PagePhoto } from "@/lib/utils/shopPages";
import { IntroPhotos } from "./IntroPhotos";
import styles from "./PageIntro.module.css";

// The only place with the text sizes (Joy ignores some of them in CSS modules)
const TITLE = { fontSize: 56, lineHeight: 1.1, mb: 2 };
const DESCRIPTION = {
  fontSize: 18,
  lineHeight: 1.6,
  maxWidth: 760,
  color: "#444",
};

type PageIntroProps = {
  title: string;
  description: string;
  photos: PagePhoto[];
};

export function PageIntro({ title, description, photos }: PageIntroProps) {
  return (
    <section className={styles.intro}>
      <Typography level="h3" sx={TITLE}>
        {title}
      </Typography>
      <Typography level="body-md" sx={DESCRIPTION}>
        {description}
      </Typography>
      <IntroPhotos photos={photos} />
    </section>
  );
}

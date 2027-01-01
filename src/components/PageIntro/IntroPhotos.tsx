import { OptionalPhoto } from "@/components/OptionalPhoto";
import type { PagePhoto } from "@/lib/utils/shopPages";
import styles from "./PageIntro.module.css";

type IntroPhotosProps = {
  photos: PagePhoto[];
};

// Photos of the same size beside each other; one alone has the full width
export function IntroPhotos({ photos }: IntroPhotosProps) {
  return (
    <div className={styles.photos}>
      {photos.map(({ src, position }) => (
        <OptionalPhoto
          key={src}
          src={src}
          position={position}
          className={styles.photo}
        />
      ))}
    </div>
  );
}

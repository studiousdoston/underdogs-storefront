import { Link } from "react-router-dom";
import { useShopWords } from "@/features/menu/useShopWords";
import "@/css/globals.css";
import styles from "./BrandVideo.module.css";

export function BrandVideo() {
  const words = useShopWords();

  return (
    <section className={`fullBleed darkBottom ${styles.section}`}>
      <video
        className={styles.video}
        src="/entrance.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className={styles.overlay}>
        <span>Shop with us:</span>
        {words.map(({ word, page, isWaiting }) => (
          <Link
            key={word}
            to={page.path}
            className={`${styles.link} ${isWaiting ? styles.waiting : ""}`}
          >
            {page.name}
          </Link>
        ))}
      </div>
    </section>
  );
}

import { useShopWords } from "@/features/menu/useShopWords";
import { ShopPhoto } from "./ShopPhoto";
import styles from "./ShopPhotos.module.css";

// "Shop men" and "Shop women" beside each other; one alone has the full width
export function ShopPhotos() {
  const people = useShopWords().filter(({ page }) => page.person);

  return (
    <section className={styles.photos} aria-label="Shop men and women">
      {people.map(({ word, page, isWaiting }) => (
        <ShopPhoto
          key={word}
          text={`Shop ${page.name.toLowerCase()}`}
          url={page.path}
          photo={`/shop-${word}.webp`}
          isWaiting={isWaiting}
        />
      ))}
    </section>
  );
}

import { StoreHeader } from "@/components/StoreHeader";
import "@/css/globals.css";
import styles from "./HomeBanner.module.css";

// The big photo at the top of the home page, with the header over it
export function HomeBanner() {
  return (
    <div className={`fullBleed ${styles.banner}`}>
      <StoreHeader isSeeThrough />
    </div>
  );
}

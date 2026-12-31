import { useState } from "react";
import { isShoes, type Product } from "@/lib/types/product";
import { SizeGuideModal } from "./SizeGuideModal";
import { useSizeGuide } from "./useSizeGuide";
import styles from "./SizeGuide.module.css";

type SizeGuideProps = {
  product: Product;
  selectedSize: string | null;
};

//* The button "Size guide" and its window; nothing without a table
export function SizeGuide({ product, selectedSize }: SizeGuideProps) {
  const guide = useSizeGuide(product._id);
  const [isOpen, setIsOpen] = useState(false);

  if (!guide) return null;

  return (
    <>
      <button
        type="button"
        className={styles.openButton}
        aria-haspopup="dialog"
        onClick={() => setIsOpen(true)}
      >
        Size guide
      </button>
      <SizeGuideModal
        guide={guide}
        isForShoes={isShoes(product)}
        selectedSize={selectedSize}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}

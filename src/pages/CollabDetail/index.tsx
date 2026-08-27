// pages/CollabDetail/CollabDetail.tsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductService from "@/services/ProductService";
import type { Product } from "@/lib/types/product";
import { Footer } from "@/components/Footer";
import { StoreHeader } from "@/components/StoreHeader";
import { ProductGrid } from "@/components/ProductGrid";
import { Typography } from "@mui/joy";
import styles from "./CollabDetail.module.css";

const productService = new ProductService();

export default function CollabDetail() {
  const { collabSlug } = useParams<{ collabSlug: string }>();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!collabSlug) return;
    setLoading(true);
    productService
      .getProductsByCollab(collabSlug)
      .then(setProducts)
      .catch((err) => console.error("fetching collab products failed:", err))
      .finally(() => setLoading(false));
  }, [collabSlug]);

  return (
    <>
      <StoreHeader />
      <div className={styles.page}>
        <div className={styles.header}>
          <Typography level="h2" className={styles.title}>
            {collabSlug?.replace(/-/g, " ")}
          </Typography>
        </div>
        <div className={styles.gridArea}>
          <ProductGrid products={products} loading={loading} />
        </div>
      </div>
      <Footer />
    </>
  );
}

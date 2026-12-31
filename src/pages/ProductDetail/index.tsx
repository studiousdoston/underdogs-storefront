import { useEffect } from "react";
import { useParams } from "react-router-dom";
import Typography from "@mui/joy/Typography";
import { StoreHeader } from "../../components/StoreHeader";
import { ProductSection } from "../../components/ProductSection";
import { ProductCardLink } from "@/components/ProductCardLink";
import { toCardProduct } from "@/lib/utils/normalizeProducts";
import { Footer } from "../../components/Footer";
import { useAppDispatch, useAppSelector } from "../../hooks";
import {
  fetchProductById,
  fetchRelatedProducts,
  resetProduct,
} from "../../features/product/productSlice";
import { ProductOverview } from "./ProductOverview";
import { ProductUnavailable } from "./ProductUnavailable";
import styles from "./ProductDetail.module.css";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();

  const {
    current: product,
    related,
    error,
  } = useAppSelector((state) => state.product);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!id) return;
    dispatch(resetProduct());
    dispatch(fetchProductById(id));
    dispatch(fetchRelatedProducts({ id, limit: 4 }));
  }, [id, dispatch]);

  if (error) {
    return (
      <>
        <StoreHeader />
        <div className={styles.top}>
          <ProductUnavailable error={error} />
        </div>
        <Footer />
      </>
    );
  }

  if (!product) {
    return (
      <>
        <StoreHeader />
        <div className={styles.top}>
          <Typography level="body-md">Loading...</Typography>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <StoreHeader />

      <ProductOverview product={product} />

      <ProductSection title="You may also like">
        {related.map((item) => (
          <ProductCardLink key={item._id} product={toCardProduct(item)} />
        ))}
      </ProductSection>

      <Footer />
    </>
  );
}

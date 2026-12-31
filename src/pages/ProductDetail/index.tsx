import { useEffect, useRef } from "react";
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
import { scrollToAndFocus } from "@/lib/utils/scrollToAndFocus";
import { ProductOverview } from "./ProductOverview";
import { ProductReviews } from "./ProductReviews";
import { ProductUnavailable } from "./ProductUnavailable";
import styles from "./ProductDetail.module.css";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();

  const {
    current: product,
    currentId,
    related,
    error,
  } = useAppSelector((state) => state.product);
  const dispatch = useAppDispatch();
  const reviewsRef = useRef<HTMLElement>(null);
  // False for the first moment of another product: Redux still has the last one
  const isCurrent = currentId === id;

  useEffect(() => {
    if (!id) return;
    dispatch(fetchProductById(id));
    dispatch(fetchRelatedProducts({ id, limit: 4 }));
    // The next visit starts empty, so it never shows old review numbers
    return () => {
      dispatch(resetProduct());
    };
  }, [id, dispatch]);

  if (isCurrent && error) {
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

  if (!isCurrent || !product) {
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

      <ProductOverview
        product={product}
        onShowReviews={() => scrollToAndFocus(reviewsRef.current)}
      />

      {/* key: another product starts at page 1 without the filter */}
      <ProductReviews
        key={product._id}
        ref={reviewsRef}
        productId={product._id}
      />

      <ProductSection title="You may also like">
        {related.map((item) => (
          <ProductCardLink key={item._id} product={toCardProduct(item)} />
        ))}
      </ProductSection>

      <Footer />
    </>
  );
}

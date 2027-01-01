import { ProductCardLink } from "@/components/ProductCardLink";
import { ProductSection } from "@/components/ProductSection";
import { useAppSelector } from "@/hooks";
import { toCardProduct } from "@/lib/utils/normalizeProducts";

// "You may also like". It keeps its place while loading and is gone when there
// are no products or loading failed
export function RelatedProducts() {
  const { related, relatedStatus } = useAppSelector((state) => state.product);
  const isLoading = relatedStatus === "idle" || relatedStatus === "loading";
  if (!isLoading && related.length === 0) return null;

  return (
    <ProductSection title="You may also like">
      {related.map((item) => (
        <ProductCardLink key={item._id} product={toCardProduct(item)} />
      ))}
    </ProductSection>
  );
}

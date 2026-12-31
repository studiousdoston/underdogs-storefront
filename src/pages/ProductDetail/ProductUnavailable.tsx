import { MessageWithLink } from "@/components/MessageWithLink";
import type { ProductLoadError } from "@/features/product/productSlice";

const ERROR_TEXTS: Record<ProductLoadError, string> = {
  NOT_FOUND: "This product is no longer available.",
  FAILED: "This product could not be loaded. Please try again later.",
};

type ProductUnavailableProps = {
  error: ProductLoadError;
};

export function ProductUnavailable({ error }: ProductUnavailableProps) {
  return (
    <MessageWithLink
      text={ERROR_TEXTS[error]}
      to="/clothes"
      linkText="Shop clothes"
    />
  );
}

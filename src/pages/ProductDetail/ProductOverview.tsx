import Typography from "@mui/joy/Typography";
import { ColorSelector } from "@/components/ColorSelector";
import { LikeButton } from "@/components/LikeButton";
import { Price } from "@/components/Price";
import { ProductGallery } from "@/components/ProductGallery";
import { SizeSelector } from "@/components/SizeSelector";
import { useCartModal } from "@/context/CartModalContext";
import { addItem } from "@/features/cart/cartSlice";
import { useAppDispatch } from "@/hooks";
import {
  getColorImages,
  getProductColors,
  getProductDescription,
  getProductDiscount,
  getProductName,
  getProductPrice,
  getProductRating,
  getProductReviewCount,
  getShopUrl,
  type Product,
} from "@/lib/types/product";
import { createCartItem } from "@/lib/utils/cartItems";
import { AddToCartButton } from "./AddToCartButton";
import { MissingColorNote } from "./MissingColorNote";
import { RatingLink } from "./RatingLink";
import { SizeGuide } from "./SizeGuide";
import { useProductChoice } from "./useProductChoice";
import styles from "./ProductDetail.module.css";

type ProductOverviewProps = {
  product: Product;
  onShowReviews: () => void;
};

//* Photos on the left; name, price, color, size and Add to cart on the right
export function ProductOverview({
  product,
  onShowReviews,
}: ProductOverviewProps) {
  const dispatch = useAppDispatch();
  const { openCart } = useCartModal();
  const {
    entry,
    missingColor,
    sizes,
    selectedSize,
    isSoldOut,
    selectColor,
    selectSize,
  } = useProductChoice(product);

  function handleAddToCart() {
    if (!entry || !selectedSize) return;
    dispatch(addItem(createCartItem(product, entry, selectedSize)));
    openCart();
  }

  return (
    <div className={styles.top}>
      {/* key: another color starts again at its first photo */}
      <ProductGallery key={entry?.color} images={getColorImages(entry)} />

      <div className={styles.info}>
        {/* Spacing via sx: Joy's Typography margin beats CSS modules */}
        <Typography
          level="h1"
          sx={{ mb: 1.5, lineHeight: 1.1, overflowWrap: "anywhere" }}
        >
          {getProductName(product)}
        </Typography>
        <Price
          price={getProductPrice(product)}
          discount={getProductDiscount(product)}
          level="title-lg"
          sx={{ mb: 1 }}
        />
        <RatingLink
          rating={getProductRating(product)}
          count={getProductReviewCount(product)}
          onClick={onShowReviews}
        />
        <Typography level="body-sm">
          {getProductDescription(product)}
        </Typography>

        {missingColor && (
          <MissingColorNote
            color={missingColor}
            shopUrl={getShopUrl(product)}
          />
        )}
        {entry && (
          <ColorSelector
            colors={getProductColors(product).map(({ color }) => color)}
            selected={entry.color}
            onSelect={selectColor}
          />
        )}
        {sizes.length > 0 && (
          <SizeSelector
            sizes={sizes}
            selected={selectedSize}
            onSelect={selectSize}
            action={<SizeGuide product={product} selectedSize={selectedSize} />}
          />
        )}
        <div className={styles.cartRow}>
          <AddToCartButton
            isSoldOut={isSoldOut}
            hasSize={selectedSize !== null}
            onAdd={handleAddToCart}
          />
          <LikeButton productId={product._id} iconSize={26} />
        </div>
      </div>
    </div>
  );
}

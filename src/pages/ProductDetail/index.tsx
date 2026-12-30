import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Typography from "@mui/joy/Typography";
import Button from "@mui/joy/Button";
import { StoreHeader } from "../../components/StoreHeader";
import { ProductGallery } from "../../components/ProductGallery";
import { SizeSelector } from "../../components/SizeSelector";
import { ProductSection } from "../../components/ProductSection";
import { ProductCardLink } from "@/components/ProductCardLink";
import { LikeButton } from "@/components/LikeButton";
import { toCardProduct } from "@/lib/utils/normalizeProducts";
import { Footer } from "../../components/Footer";
import { Price } from "@/components/Price";
import { useAppDispatch, useAppSelector } from "../../hooks";
import {
  fetchProductById,
  fetchRelatedProducts,
  resetProduct,
} from "../../features/product/productSlice";
import {
  getProductName,
  getProductPrice,
  getProductDiscount,
  getProductFinalPrice,
  getProductDescription,
  getProductImages,
  getProductVariants,
  getProductSoldNum,
  isCloth,
} from "../../lib/types/product";

import styles from "./ProductDetail.module.css";
import { useCartModal } from "@/context/CartModalContext";
import { ItemSize, ItemType } from "@/lib/enums/order.enum";
import { addItem } from "@/features/cart/cartSlice";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();

  const {
    current: product,
    related,
    status,
  } = useAppSelector((state) => state.product);
  const dispatch = useAppDispatch();

  const { openCart } = useCartModal();

  function handleAddToCart() {
    if (!selectedSize || !product) return;

    dispatch(
      addItem({
        productId: product._id,
        itemType: isCloth(product) ? ItemType.CLOTH : ItemType.ACCESSORY,
        itemSize: selectedSize as ItemSize,
        itemQuantity: 1,
        itemName: getProductName(product),
        itemPrice: getProductFinalPrice(product), // discounted, matches backend total
        itemOriginalPrice: getProductPrice(product),
        itemDiscount: getProductDiscount(product),
        imageUrl: getProductImages(product)[0],
      }),
    );
    openCart();
  }
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    dispatch(resetProduct());
    setSelectedSize(null);
    dispatch(fetchProductById(id));
    dispatch(fetchRelatedProducts({ id, limit: 4 }));
  }, [id, dispatch]);

  if (status === "loading" || status === "idle" || !product) {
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

  if (status === "failed") {
    return (
      <>
        <StoreHeader />
        <div className={styles.top}>
          <Typography level="body-md">Product not found.</Typography>
        </div>
        <Footer />
      </>
    );
  }

  const variants = getProductVariants(product);

  return (
    <>
      <StoreHeader />

      <div className={styles.top}>
        <ProductGallery images={getProductImages(product)} />

        <div className={styles.info}>
          <span>
            <Typography level="title-lg" className={styles.titleLabel}>
              Title:
            </Typography>
            <Typography level="body-sm" className={styles.titleText}>
              {getProductName(product)}
            </Typography>
          </span>
          <span>
            <Typography level="title-lg" className={styles.descLabel}>
              Description:
            </Typography>
            <Typography level="body-sm" className={styles.description}>
              {getProductDescription(product)}
            </Typography>
          </span>
          <Typography level="body-sm" className={styles.rating}>
            ★★★★★ ({getProductSoldNum(product)})
          </Typography>
          <Price
            price={getProductPrice(product)}
            discount={getProductDiscount(product)}
            level="title-lg"
            className={styles.price}
          />

          <SizeSelector
            sizes={variants}
            selected={selectedSize}
            onSelect={setSelectedSize}
          />
          <div className={styles.cartRow}>
            <Button
              size="lg"
              className={styles.addToCart}
              disabled={!selectedSize}
              onClick={handleAddToCart}
            >
              Add to Cart
            </Button>
            <LikeButton productId={product._id} iconSize={26} />
          </div>
        </div>
      </div>

      <ProductSection title="You may also like">
        {related.map((item) => (
          <ProductCardLink key={item._id} product={toCardProduct(item)} />
        ))}
      </ProductSection>

      <Footer />
    </>
  );
}

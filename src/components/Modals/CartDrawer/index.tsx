import { useEffect } from "react";
import { X } from "lucide-react";
import Drawer from "@mui/joy/Drawer";
import Typography from "@mui/joy/Typography";
import Button from "@mui/joy/Button";
import IconButton from "@mui/joy/IconButton";
import { useNavigate } from "react-router-dom";
import { useCartModal } from "../../../context/CartModalContext";
import { useAuthModal } from "../../../context/AuthModalContext";
import { CartItem } from "../CartItem";
import { CartSummary } from "../CartSummary";
import { formatSize } from "@/lib/utils/size";
import styles from "./CartDrawer.module.css";
import { useAppDispatch, useAppSelector } from "../../../hooks";
import {
  increaseQuantity,
  decreaseQuantity,
  removeItem,
  checkout,
  refreshCart,
  fetchShipping,
} from "@/features/cart/cartSlice";

export function CartDrawer() {
  const { isOpenCart, closeCart } = useCartModal();
  const { open: openAuthModal } = useAuthModal();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { items, checkoutStatus, error, shipping } = useAppSelector(
    (state) => state.cart,
  );
  const { user } = useAppSelector((state) => state.member);

  // On every open: current prices (skipped when the cart is empty) and shipping
  useEffect(() => {
    if (!isOpenCart) return;
    dispatch(refreshCart());
    dispatch(fetchShipping());
  }, [isOpenCart, dispatch]);

  async function handleCheckout() {
    if (!user) {
      closeCart();
      openAuthModal();
      return;
    }
    const result = await dispatch(checkout());
    if (checkout.fulfilled.match(result)) {
      closeCart();
      navigate("/checkout"); // choose an address and pay there
    }
  }

  return (
    <Drawer
      anchor="right"
      open={isOpenCart}
      onClose={closeCart}
      sx={{ "--Drawer-horizontalSize": "420px" }}
      slotProps={{
        backdrop: {
          sx: { backdropFilter: "none", backgroundColor: "rgba(0, 0, 0, 0.4)" },
        },
      }}
    >
      <div className={styles.panel}>
        <div className={styles.header}>
          <Typography level="title-lg">Your Cart</Typography>
          <IconButton variant="plain" size="sm" onClick={closeCart}>
            <X size={20} />
          </IconButton>
        </div>

        <div className={styles.items}>
          {items.length === 0 ? (
            <Typography level="body-sm" className={styles.empty}>
              Your cart is empty.
            </Typography>
          ) : (
            items.map((item) => (
              <CartItem
                key={`${item.productId}-${item.itemSize}`}
                name={`${item.itemName} (${formatSize(item.itemSize)})`}
                price={item.itemOriginalPrice ?? item.itemPrice}
                discount={item.itemDiscount}
                quantity={item.itemQuantity}
                imageUrl={item.imageUrl}
                onIncrease={() =>
                  dispatch(
                    increaseQuantity({
                      productId: item.productId,
                      itemSize: item.itemSize,
                    }),
                  )
                }
                onDecrease={() =>
                  dispatch(
                    decreaseQuantity({
                      productId: item.productId,
                      itemSize: item.itemSize,
                    }),
                  )
                }
                onRemove={() =>
                  dispatch(
                    removeItem({
                      productId: item.productId,
                      itemSize: item.itemSize,
                    }),
                  )
                }
              />
            ))
          )}
        </div>

        <div className={styles.footer}>
          {items.length > 0 && (
            <CartSummary items={items} shipping={shipping} />
          )}
          
          {/* Checkout failure message from the backend, shown inside the cart */}
          {error && (
            <Typography
              level="body-sm"
              role="alert"
              color="danger"
              sx={{ mb: 1.5 }}
            >
              {error}
            </Typography>
          )}
          <Button
            size="lg"
            className={styles.checkout}
            onClick={handleCheckout}
            disabled={items.length === 0 || checkoutStatus === "loading"}
          >
            {checkoutStatus === "loading" ? "Placing order..." : "Checkout"}
          </Button>
        </div>
      </div>
    </Drawer>
  );
}

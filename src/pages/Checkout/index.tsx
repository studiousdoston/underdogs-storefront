import Typography from "@mui/joy/Typography";
import { StoreHeader } from "@/components/StoreHeader";
import { Footer } from "@/components/Footer";
import { LoginPrompt } from "@/components/LoginPrompt";
import { useAppSelector } from "@/hooks";
import { CheckoutContent } from "./CheckoutContent";
import styles from "./Checkout.module.css";

export default function Checkout() {
  const { user, status } = useAppSelector((state) => state.member);
  // fetchMe starts on app load; until it ends we can't tell guests from members
  const checkingLogin = status === "idle" || status === "loading";

  return (
    <>
      <StoreHeader />

      <div className={styles.page}>
        {/* Spacing via sx: Joy's Typography margin beats CSS modules */}
        <Typography level="h2" className={styles.title} sx={{ mb: 5 }}>
          Checkout
        </Typography>

        {user ? (
          <CheckoutContent />
        ) : checkingLogin ? (
          <Typography level="body-md">Loading...</Typography>
        ) : (
          <LoginPrompt text="Please log in to choose a delivery address and place your order." />
        )}
      </div>

      <Footer />
    </>
  );
}

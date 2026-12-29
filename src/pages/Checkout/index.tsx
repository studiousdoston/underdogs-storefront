import Typography from "@mui/joy/Typography";
import { StoreHeader } from "@/components/StoreHeader";
import { Footer } from "@/components/Footer";
import { useAppSelector } from "@/hooks";
import { DeliveryAddress } from "./DeliveryAddress";
import { LoginPrompt } from "./LoginPrompt";
import styles from "./Checkout.module.css";

export default function Checkout() {
  const { user, status } = useAppSelector((state) => state.member);
  // fetchMe starts on app load; until it ends we can't tell guests from members
  const checkingLogin = status === "idle" || status === "loading";

  return (
    <>
      <StoreHeader />

      <div className={styles.page}>
        <Typography level="h2" className={styles.title}>
          Checkout
        </Typography>

        {user ? (
          <DeliveryAddress />
        ) : checkingLogin ? (
          <Typography level="body-md">Loading...</Typography>
        ) : (
          <LoginPrompt />
        )}
      </div>

      <Footer />
    </>
  );
}

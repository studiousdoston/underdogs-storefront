import Typography from "@mui/joy/Typography";
import { StoreHeader } from "@/components/StoreHeader";
import { Footer } from "@/components/Footer";
import { LoginPrompt } from "@/components/LoginPrompt";
import { useAppSelector } from "@/hooks";
import { OrderHistory } from "./OrderHistory";
import styles from "./Orders.module.css";

export default function Orders() {
  const { user, status } = useAppSelector((state) => state.member);
  // fetchMe starts on app load; until it ends we can't tell guests from members
  const checkingLogin = status === "idle" || status === "loading";

  return (
    <>
      <StoreHeader />

      <div className={styles.page}>
        {/* Spacing via sx: Joy's Typography margin beats CSS modules */}
        <Typography level="h2" className={styles.title} sx={{ mb: 5 }}>
          My orders
        </Typography>

        {user ? (
          <OrderHistory />
        ) : checkingLogin ? (
          <Typography level="body-md">Loading...</Typography>
        ) : (
          <LoginPrompt text="Please log in to see your orders." />
        )}
      </div>

      <Footer />
    </>
  );
}

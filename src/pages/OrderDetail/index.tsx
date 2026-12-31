import { Link, useLocation, useParams } from "react-router-dom";
import Typography from "@mui/joy/Typography";
import { ChevronLeft } from "lucide-react";
import { StoreHeader } from "@/components/StoreHeader";
import { Footer } from "@/components/Footer";
import { LoginPrompt } from "@/components/LoginPrompt";
import { useAppSelector } from "@/hooks";
import { getOrdersUrl } from "@/lib/utils/orderUrl";
import { OrderDetailContent } from "./OrderDetailContent";
import styles from "./OrderDetail.module.css";

export default function OrderDetail() {
  const { id = "" } = useParams<{ id: string }>();
  const { state: routeState } = useLocation();
  const { user, status } = useAppSelector((state) => state.member);
  // fetchMe starts on app load; until it ends we can't tell guests from members
  const checkingLogin = status === "idle" || status === "loading";

  return (
    <>
      <StoreHeader />

      <div className={styles.page}>
        <Link to={getOrdersUrl(routeState)} className={styles.back}>
          <ChevronLeft size={16} />
          <Typography level="body-sm">
            Back to my orders
          </Typography>
        </Link>

        {user ? (
          <OrderDetailContent orderId={id} />
        ) : checkingLogin ? (
          <Typography level="body-md">Loading...</Typography>
        ) : (
          <LoginPrompt text="Please log in to see this order." />
        )}
      </div>

      <Footer />
    </>
  );
}

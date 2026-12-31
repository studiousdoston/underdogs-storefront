import { useParams, useSearchParams } from "react-router-dom";
import Typography from "@mui/joy/Typography";
import { StoreHeader } from "@/components/StoreHeader";
import { Footer } from "@/components/Footer";
import { LoginPrompt } from "@/components/LoginPrompt";
import { useAppSelector } from "@/hooks";
import { REVIEW_ORDER_PARAM } from "@/lib/utils/reviewUrl";
import { ReviewContent } from "./ReviewContent";
import styles from "./Review.module.css";

// /reviews/new/:orderItemId?order=<id> and /reviews/:id/edit
export default function Review() {
  const { id: reviewId = null, orderItemId = "" } = useParams();
  const [searchParams] = useSearchParams();
  const { user, status } = useAppSelector((state) => state.member);
  // fetchMe starts on app load; until it ends we can't tell guests from members
  const checkingLogin = status === "idle" || status === "loading";

  return (
    <>
      <StoreHeader />

      <div className={styles.page}>
        {/* Spacing via sx: Joy's Typography margin beats CSS modules */}
        <Typography level="h2" className={styles.title} sx={{ mb: 5 }}>
          {reviewId ? "Change my review" : "Write a review"}
        </Typography>

        {user ? (
          <ReviewContent
            key={reviewId ?? orderItemId}
            reviewId={reviewId}
            orderItemId={orderItemId}
            orderId={searchParams.get(REVIEW_ORDER_PARAM)}
          />
        ) : checkingLogin ? (
          <Typography level="body-md">Loading...</Typography>
        ) : (
          <LoginPrompt text="Please log in to write a review." />
        )}
      </div>

      <Footer />
    </>
  );
}

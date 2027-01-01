import { useParams, useSearchParams } from "react-router-dom";
import Typography from "@mui/joy/Typography";
import { TitledPage } from "@/components/TitledPage";
import { LoginPrompt } from "@/components/LoginPrompt";
import { useAppSelector } from "@/hooks";
import { REVIEW_ORDER_PARAM } from "@/lib/utils/reviewUrl";
import { ReviewContent } from "./ReviewContent";

// /reviews/new/:orderItemId?order=<id> and /reviews/:id/edit
export default function Review() {
  const { id: reviewId = null, orderItemId = "" } = useParams();
  const [searchParams] = useSearchParams();
  const { user, status } = useAppSelector((state) => state.member);
  // fetchMe starts on app load; until it ends we can't tell guests from members
  const checkingLogin = status === "idle" || status === "loading";

  return (
    <TitledPage title={reviewId ? "Change my review" : "Write a review"}>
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
    </TitledPage>
  );
}

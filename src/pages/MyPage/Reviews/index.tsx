import Typography from "@mui/joy/Typography";
import { LoadError } from "@/components/LoadError";
import { MessageWithLink } from "@/components/MessageWithLink";
import { useNewsPage } from "@/features/news/useNewsPage";
import { fetchMyReviews } from "@/features/review/reviewSlice";
import { useLoadMyReviews } from "@/features/review/useLoadMyReviews";
import { useAppDispatch, useAppSelector } from "@/hooks";
import { MyPageSection } from "../MyPageSection";
import { ReviewBoxes } from "./ReviewBoxes";

const TITLE = "My reviews";

export function Reviews() {
  const dispatch = useAppDispatch();
  const { mine, status, isOutdated } = useAppSelector((state) => state.review);
  const loadNumber = useNewsPage("reviews", isOutdated);
  useLoadMyReviews(loadNumber);

  // Before the first load it would be the error of another page
  if (status === "failed" && loadNumber > 0) {
    return (
      <MyPageSection title={TITLE}>
        <LoadError
          what="your reviews"
          onRetry={() => dispatch(fetchMyReviews())}
        />
      </MyPageSection>
    );
  }
  if (!mine) {
    return (
      <MyPageSection title={TITLE}>
        <Typography level="body-md">Loading...</Typography>
      </MyPageSection>
    );
  }
  if (mine.reviews.length === 0 && mine.toReview.length === 0) {
    return (
      <MyPageSection title={TITLE}>
        <MessageWithLink
          text="You have no reviews yet. You can review a product after it is delivered."
          to="/orders"
          linkText="Go to my orders"
        />
      </MyPageSection>
    );
  }
  return <ReviewBoxes mine={mine} />;
}

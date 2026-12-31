import { Link } from "react-router-dom";
import Button from "@mui/joy/Button";

type ReviewLinkProps = {
  text: string; // "Write a review" or "Change my review"
  to: string;
  state?: unknown; // router state for the next page
  productName?: string; // for screen readers, when a page has several
  size?: "sm" | "md";
};

// Button link to the review form
export function ReviewLink({
  text,
  to,
  state,
  productName,
  size = "sm",
}: ReviewLinkProps) {
  return (
    <Button
      component={Link}
      to={to}
      state={state}
      size={size}
      variant="outlined"
      aria-label={productName && `${text}: ${productName}`}
    >
      {text}
    </Button>
  );
}

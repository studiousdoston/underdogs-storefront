import { Link } from "react-router-dom";
import Button from "@mui/joy/Button";

type ReviewLinkProps = {
  text: string; // "Write a review" or "Change my review"
  to: string;
  productName?: string; // for screen readers, when a page has several
  size?: "sm" | "md";
};

// Button link to the review form
export function ReviewLink({
  text,
  to,
  productName,
  size = "sm",
}: ReviewLinkProps) {
  return (
    <Button
      component={Link}
      to={to}
      size={size}
      variant="outlined"
      aria-label={productName && `${text}: ${productName}`}
    >
      {text}
    </Button>
  );
}

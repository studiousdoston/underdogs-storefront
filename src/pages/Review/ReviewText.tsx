import FormControl from "@mui/joy/FormControl";
import FormHelperText from "@mui/joy/FormHelperText";
import FormLabel from "@mui/joy/FormLabel";
import Textarea from "@mui/joy/Textarea";
import { getReviewTextLength, MAX_REVIEW_TEXT } from "@/lib/utils/reviewForm";

type ReviewTextProps = {
  value: string;
  onChange: (text: string) => void;
};

// No maxLength: it would cut off a pasted text without a word. The counter
// turns red instead, and the form says why it can't be sent
export function ReviewText({ value, onChange }: ReviewTextProps) {
  const length = getReviewTextLength(value);
  const isTooLong = length > MAX_REVIEW_TEXT;

  return (
    <FormControl error={isTooLong}>
      <FormLabel>Your review (optional)</FormLabel>
      <Textarea
        size="lg"
        minRows={5}
        maxRows={14}
        value={value}
        placeholder="How does it fit? How does it feel?"
        onChange={(e) => onChange(e.target.value)}
      />
      <FormHelperText>
        {length} of {MAX_REVIEW_TEXT}
      </FormHelperText>
    </FormControl>
  );
}

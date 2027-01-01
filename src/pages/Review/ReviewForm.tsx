import { SendForm } from "@/components/SendForm";
import { TextAreaField } from "@/components/TextAreaField";
import type { ReviewSubject } from "@/lib/types/review";
import { MAX_REVIEW_TEXT } from "@/lib/utils/reviewForm";
import { BodySizeFields } from "./BodySizeFields";
import { ReviewPhotos } from "./ReviewPhotos";
import { ReviewProduct } from "./ReviewProduct";
import { StarPicker } from "./StarPicker";
import { useReviewForm } from "./useReviewForm";

type ReviewFormProps = {
  subject: ReviewSubject;
  onSaved: () => void;
};

export function ReviewForm({ subject, onSaved }: ReviewFormProps) {
  const { values, setField, hasChanges, error, saving, submit } = useReviewForm(
    subject,
    onSaved,
  );
  const isNew = !subject.review;

  return (
    <SendForm
      intro={<ReviewProduct product={subject.product} />}
      error={error}
      sending={saving}
      disabled={!isNew && !hasChanges}
      buttonText={isNew ? "Publish review" : "Save changes"}
      onSubmit={submit}
    >
      <StarPicker
        value={values.rating}
        onChange={(rating) => setField("rating", rating)}
      />
      <TextAreaField
        label="Your review (optional)"
        value={values.text}
        maxLength={MAX_REVIEW_TEXT}
        placeholder="How does it fit? How does it feel?"
        onChange={(text) => setField("text", text)}
      />
      <ReviewPhotos
        photos={values.photos}
        locked={saving}
        onChange={(photos) => setField("photos", photos)}
      />
      <BodySizeFields
        height={values.height}
        weight={values.weight}
        onChange={setField}
      />
    </SendForm>
  );
}

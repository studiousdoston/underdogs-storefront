import type { FormEvent } from "react";
import Button from "@mui/joy/Button";
import { FormError } from "@/components/FormError";
import type { ReviewSubject } from "@/lib/types/review";
import { BodySizeFields } from "./BodySizeFields";
import { ReviewPhotos } from "./ReviewPhotos";
import { ReviewProduct } from "./ReviewProduct";
import { ReviewText } from "./ReviewText";
import { StarPicker } from "./StarPicker";
import { useReviewForm } from "./useReviewForm";
import styles from "./ReviewForm.module.css";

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

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void submit();
  }

  return (
    // noValidate: our messages show inside the form instead of browser popups
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <ReviewProduct product={subject.product} />

      {/* Locked while saving, so nothing typed meanwhile gets lost */}
      <fieldset className={styles.fields} disabled={saving}>
        <StarPicker
          value={values.rating}
          onChange={(rating) => setField("rating", rating)}
        />
        <ReviewText
          value={values.text}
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
      </fieldset>

      <FormError message={error} />

      <Button
        type="submit"
        size="lg"
        className={styles.submit}
        loading={saving}
        disabled={saving || (!isNew && !hasChanges)}
      >
        {isNew ? "Publish review" : "Save changes"}
      </Button>
    </form>
  );
}

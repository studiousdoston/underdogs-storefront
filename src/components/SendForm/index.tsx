import type { FormEvent, ReactNode, Ref } from "react";
import Button from "@mui/joy/Button";
import { FormError } from "@/components/FormError";
import styles from "./SendForm.module.css";

type SendFormProps = {
  ref?: Ref<HTMLFormElement>;
  intro?: ReactNode; // above the fields, never locked
  children: ReactNode; // the fields
  error: string | null;
  sending: boolean;
  disabled?: boolean; // the button only
  buttonText: string;
  onSubmit: () => void;
};

// The fields of a form page, the error and the button
export function SendForm({
  ref,
  intro,
  children,
  error,
  sending,
  disabled = false,
  buttonText,
  onSubmit,
}: SendFormProps) {
  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSubmit();
  }

  return (
    // noValidate: our messages show inside the form instead of browser popups
    <form
      ref={ref}
      className={styles.form}
      onSubmit={handleSubmit}
      noValidate
    >
      {intro}

      {/* Locked while sending, so nothing typed meanwhile gets lost */}
      <fieldset className={styles.fields} disabled={sending}>
        {children}
      </fieldset>

      <FormError message={error} />

      <Button
        type="submit"
        size="lg"
        className={styles.submit}
        loading={sending}
        disabled={sending || disabled}
      >
        {buttonText}
      </Button>
    </form>
  );
}

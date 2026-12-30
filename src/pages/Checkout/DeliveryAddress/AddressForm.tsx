import { useState, type FormEvent } from "react";
import Typography from "@mui/joy/Typography";
import Button from "@mui/joy/Button";
import { FormError } from "@/components/FormError";
import { FormField } from "@/components/FormField";
import type { AddressFormValues, MemberAddress } from "@/lib/types/address";
import {
  toFormValues,
  toPostalCodeDigits,
  validateAddressForm,
} from "@/lib/utils/address";
import styles from "./AddressForm.module.css";

type AddressFormProps = {
  title: string;
  address?: MemberAddress; // given when editing
  // Resolves to the error to show, or null on success
  onSubmit: (values: AddressFormValues) => Promise<string | null>;
  onCancel?: () => void; // no Cancel button when left out
};

export function AddressForm({
  title,
  address,
  onSubmit,
  onCancel,
}: AddressFormProps) {
  const [values, setValues] = useState(() => toFormValues(address));
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  function setField(field: keyof AddressFormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const invalid = validateAddressForm(values);
    if (invalid) return setError(invalid);

    setSaving(true);
    setError(await onSubmit(values)); // the backend's message, or null
    setSaving(false);
  }

  return (
    // noValidate: our messages show inside the form instead of browser popups
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <Typography level="title-md">{title}</Typography>

      <FormField
        label="Postal code"
        value={values.postalCode}
        onChange={(v) => setField("postalCode", toPostalCodeDigits(v))}
        required
        inputProps={{
          inputMode: "numeric", // number keyboard on phones
          autoComplete: "postal-code",
          maxLength: 5,
        }}
      />
      <FormField
        label="Address"
        value={values.address}
        onChange={(v) => setField("address", v)}
        required
        inputProps={{ autoComplete: "address-line1", maxLength: 200 }}
      />
      <FormField
        label="Details (optional)"
        value={values.addressDetail}
        onChange={(v) => setField("addressDetail", v)}
        inputProps={{ autoComplete: "address-line2", maxLength: 100 }}
      />

      <FormError message={error} />

      <div className={styles.actions}>
        <Button type="submit" size="lg" loading={saving}>
          Save address
        </Button>
        {onCancel && (
          <Button size="lg" variant="plain" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}

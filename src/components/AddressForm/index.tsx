import { useState, type FormEvent } from "react";
import Typography from "@mui/joy/Typography";
import Button from "@mui/joy/Button";
import { FormError } from "@/components/FormError";
import type {
  AddressFormValues,
  FoundAddress,
  MemberAddress,
} from "@/lib/types/address";
import {
  applyFoundAddress,
  getValuesForCountry,
  toFormValues,
  validateAddressForm,
} from "@/lib/utils/address";
import { isKorea } from "@/lib/utils/country";
import { CountrySelect } from "./CountrySelect";
import { ForeignAddressFields } from "./ForeignAddressFields";
import { KoreanAddressFields } from "./KoreanAddressFields";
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

  function changeCountry(country: string) {
    setValues(getValuesForCountry(country, address));
    setError(null); // it was about the other country's fields
  }

  function fillFoundAddress(found: FoundAddress) {
    setValues((prev) => applyFoundAddress(prev, found));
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

      <CountrySelect value={values.country} onChange={changeCountry} />
      {isKorea(values.country) ? (
        <KoreanAddressFields
          values={values}
          onChange={setField}
          onFound={fillFoundAddress}
        />
      ) : (
        <ForeignAddressFields values={values} onChange={setField} />
      )}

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

import { FormField } from "@/components/FormField";
import type { AddressFormValues } from "@/lib/types/address";
import {
  MAX_ADDRESS,
  MAX_FOREIGN_POSTAL_CODE,
  MAX_TEXT,
} from "@/lib/utils/address";

type ForeignAddressFieldsProps = {
  values: AddressFormValues;
  onChange: (field: keyof AddressFormValues, value: string) => void;
};

// Every country except South Korea
export function ForeignAddressFields({
  values,
  onChange,
}: ForeignAddressFieldsProps) {
  return (
    <>
      <FormField
        label="Address"
        value={values.address}
        onChange={(v) => onChange("address", v)}
        required
        inputProps={{ autoComplete: "address-line1", maxLength: MAX_ADDRESS }}
      />
      <FormField
        label="Details (optional)"
        value={values.addressDetail}
        onChange={(v) => onChange("addressDetail", v)}
        inputProps={{ autoComplete: "address-line2", maxLength: MAX_TEXT }}
      />
      <FormField
        label="City"
        value={values.city}
        onChange={(v) => onChange("city", v)}
        required
        inputProps={{ autoComplete: "address-level2", maxLength: MAX_TEXT }}
      />
      <FormField
        label="State or region (optional)"
        value={values.region}
        onChange={(v) => onChange("region", v)}
        inputProps={{ autoComplete: "address-level1", maxLength: MAX_TEXT }}
      />
      <FormField
        label="Postal code (optional)"
        value={values.postalCode}
        onChange={(v) => onChange("postalCode", v)}
        inputProps={{
          autoComplete: "postal-code",
          maxLength: MAX_FOREIGN_POSTAL_CODE,
        }}
      />
    </>
  );
}

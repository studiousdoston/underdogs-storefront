import { useRef } from "react";
import { FormField } from "@/components/FormField";
import type { AddressFormValues, FoundAddress } from "@/lib/types/address";
import {
  MAX_ADDRESS,
  MAX_TEXT,
  toPostalCodeDigits,
} from "@/lib/utils/address";
import { AddressSearch } from "./AddressSearch";

type KoreanAddressFieldsProps = {
  values: AddressFormValues;
  onChange: (field: keyof AddressFormValues, value: string) => void;
  onFound: (found: FoundAddress) => void; // a search result was chosen
};

// No city or region: the address line already contains them
export function KoreanAddressFields({
  values,
  onChange,
  onFound,
}: KoreanAddressFieldsProps) {
  const detailRef = useRef<HTMLInputElement>(null);

  function handleSelect(found: FoundAddress) {
    onFound(found);
    detailRef.current?.focus(); // the only part the search can't fill in
  }

  return (
    <>
      <AddressSearch onSelect={handleSelect} />
      <FormField
        label="Postal code"
        value={values.postalCode}
        onChange={(v) => onChange("postalCode", toPostalCodeDigits(v))}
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
        onChange={(v) => onChange("address", v)}
        required
        inputProps={{ autoComplete: "address-line1", maxLength: MAX_ADDRESS }}
      />
      <FormField
        label="Details (optional)"
        value={values.addressDetail}
        onChange={(v) => onChange("addressDetail", v)}
        inputProps={{ autoComplete: "address-line2", maxLength: MAX_TEXT }}
        inputRef={detailRef}
      />
    </>
  );
}

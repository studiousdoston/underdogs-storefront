import type {
  AddressChanges,
  AddressFormValues,
  MemberAddress,
  NewAddressInput,
} from "@/lib/types/address";

export const MAX_ADDRESSES = 3; // same limit as the backend

//* SELECTION
// Keeps the current choice while it exists, otherwise the default (or the first)
export function pickSelectedAddressId(
  addresses: MemberAddress[],
  currentId: string | null,
): string | null {
  if (currentId && addresses.some((a) => a._id === currentId)) return currentId;
  return (addresses.find((a) => a.isDefault) ?? addresses[0])?._id ?? null;
}

// The id that is in the new list but not in the old one (the added address)
export function findAddedAddressId(
  before: MemberAddress[],
  after: MemberAddress[],
): string | null {
  const oldIds = new Set(before.map((a) => a._id));
  return after.find((a) => !oldIds.has(a._id))?._id ?? null;
}

//* FORM
export function toFormValues(address?: MemberAddress): AddressFormValues {
  return {
    postalCode: address?.postalCode ?? "",
    address: address?.address ?? "",
    addressDetail: address?.addressDetail ?? "",
  };
}

// Keeps only digits, at most 5, so the postal code field can't hold anything else
export function toPostalCodeDigits(value: string): string {
  return value.replace(/\D/g, "").slice(0, 5);
}

// Same rules as the backend schema, so most mistakes are caught before sending
export function validateAddressForm(values: AddressFormValues): string | null {
  if (!/^\d{5}$/.test(values.postalCode)) {
    return "Postal code must be exactly 5 digits.";
  }
  if (!values.address.trim()) return "Please enter your address.";
  return null;
}

function trimFormValues(values: AddressFormValues): AddressFormValues {
  return {
    postalCode: values.postalCode,
    address: values.address.trim(),
    addressDetail: values.addressDetail.trim(),
  };
}

// Leaves out an empty addressDetail
export function toNewAddressInput(values: AddressFormValues): NewAddressInput {
  const { postalCode, address, addressDetail } = trimFormValues(values);
  return { postalCode, address, ...(addressDetail && { addressDetail }) };
}

// Only the fields that differ from the saved address; {} when nothing changed
export function getAddressChanges(
  saved: MemberAddress,
  values: AddressFormValues,
): AddressChanges {
  const next = trimFormValues(values);
  const current = toFormValues(saved);
  const keys = Object.keys(next) as (keyof AddressFormValues)[];
  return Object.fromEntries(
    keys.filter((key) => next[key] !== current[key]).map((k) => [k, next[k]]),
  );
}

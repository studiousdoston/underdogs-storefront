import type {
  AddressChanges,
  AddressFormValues,
  AddressLines,
  FoundAddress,
  MemberAddress,
  NewAddressInput,
} from "@/lib/types/address";
import { DEFAULT_COUNTRY, isKorea } from "@/lib/utils/country";

export const MAX_ADDRESSES = 3; // same limit as the backend
export const MAX_ADDRESS = 200; // characters, like the two below
export const MAX_TEXT = 100; // details, city and region
export const MAX_FOREIGN_POSTAL_CODE = 12;

const KOREAN_POSTAL_CODE = /^\d{5}$/;
const FOREIGN_POSTAL_CODE = /^[A-Za-z0-9 -]{1,12}$/;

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

//* DISPLAY
// "Austin, Texas"; "" when both are missing
export function formatCityAndRegion({ city, region }: AddressLines): string {
  return [city, region].filter(Boolean).join(", ");
}

//* FORM
function emptyFormValues(country: string): AddressFormValues {
  return {
    country,
    postalCode: "",
    address: "",
    addressDetail: "",
    city: "",
    region: "",
  };
}

export function toFormValues(address?: MemberAddress): AddressFormValues {
  return {
    country: address?.country ?? DEFAULT_COUNTRY,
    postalCode: address?.postalCode ?? "",
    address: address?.address ?? "",
    addressDetail: address?.addressDetail ?? "",
    city: address?.city ?? "",
    region: address?.region ?? "",
  };
}

// Another country empties the fields; the saved country brings its values back
export function getValuesForCountry(
  country: string,
  saved?: MemberAddress,
): AddressFormValues {
  const savedValues = toFormValues(saved);
  return savedValues.country === country
    ? savedValues
    : emptyFormValues(country);
}

// Details belong to the address they were typed for: they are cleared when the
// result replaces a different one, and kept when the address was empty
export function applyFoundAddress(
  values: AddressFormValues,
  found: FoundAddress,
): AddressFormValues {
  const previous = values.address.trim();
  const isReplaced = previous !== "" && previous !== found.address;
  return {
    ...values,
    ...found,
    addressDetail: isReplaced ? "" : values.addressDetail,
  };
}

// Keeps only digits, at most 5, so the Korean postal code can't hold anything else
export function toPostalCodeDigits(value: string): string {
  return value.replace(/\D/g, "").slice(0, 5);
}

// A Korean address line already contains the city, so city and region stay empty
function cleanFormValues(values: AddressFormValues): AddressFormValues {
  const korean = isKorea(values.country);
  return {
    country: values.country,
    postalCode: values.postalCode.trim(),
    address: values.address.trim(),
    addressDetail: values.addressDetail.trim(),
    city: korean ? "" : values.city.trim(),
    region: korean ? "" : values.region.trim(),
  };
}

//* VALIDATION (same rules, order and messages as the backend's AddressService)
export function validateAddressForm(values: AddressFormValues): string | null {
  const clean = cleanFormValues(values);
  return (
    checkAddressLine(clean) ??
    checkPostalCode(clean) ??
    checkCity(clean) ??
    checkMaxLength(clean.addressDetail, "Address details", MAX_TEXT) ??
    checkMaxLength(clean.region, "Region", MAX_TEXT)
  );
}

function checkAddressLine({ address }: AddressFormValues): string | null {
  if (!address) return "Address is required.";
  return checkMaxLength(address, "Address", MAX_ADDRESS);
}

function checkPostalCode(values: AddressFormValues): string | null {
  const { country, postalCode } = values;
  if (isKorea(country)) {
    return KOREAN_POSTAL_CODE.test(postalCode)
      ? null
      : "Postal code must be exactly 5 digits.";
  }
  if (postalCode && !FOREIGN_POSTAL_CODE.test(postalCode)) {
    return "Postal code can have letters, digits, spaces and hyphens, at most 12 characters.";
  }
  return null;
}

function checkCity({ country, city }: AddressFormValues): string | null {
  if (!isKorea(country) && !city) return "City is required.";
  return checkMaxLength(city, "City", MAX_TEXT);
}

function checkMaxLength(
  value: string,
  name: string,
  max: number,
): string | null {
  return value.length > max
    ? `${name} can be at most ${max} characters.`
    : null;
}

//* SAVING
// Leaves out the empty fields
export function toNewAddressInput(values: AddressFormValues): NewAddressInput {
  const { country, address, postalCode, addressDetail, city, region } =
    cleanFormValues(values);
  return {
    country,
    address,
    ...(postalCode && { postalCode }),
    ...(addressDetail && { addressDetail }),
    ...(city && { city }),
    ...(region && { region }),
  };
}

// Only the fields that differ from the saved address ("" removes one);
// {} when nothing changed
export function getAddressChanges(
  saved: MemberAddress,
  values: AddressFormValues,
): AddressChanges {
  const next = cleanFormValues(values);
  const current = toFormValues(saved);
  const keys = Object.keys(next) as (keyof AddressFormValues)[];
  return Object.fromEntries(
    keys.filter((key) => next[key] !== current[key]).map((k) => [k, next[k]]),
  );
}

import type { Member, ProfileChanges } from "@/lib/types/member";
import { validateNick } from "@/lib/utils/memberRules";

export type ProfileFormValues = {
  memberNick: string;
  memberPhone: string; // as typed; Korean numbers with hyphens
};

// Same phone rules and message as the backend's Profile.service.ts
const PHONE_SEPARATORS = /[\s\-.()[\]]/g;
const KOREAN_PREFIX = /^\+820?/; // the 0 is for "+82 (0)10..."
const KOREAN_PHONE = /^0\d{8,10}$/;
const FOREIGN_PHONE = /^\+[1-9]\d{7,14}$/; // no country code starts with 0
const PHONE_RULE =
  "Enter a Korean number, or an international one starting with +.";

//* USERNAME
// Array.from keeps an emoji in one piece
export function getFirstLetter(memberNick: string): string {
  return (Array.from(memberNick.trim())[0] ?? "").toUpperCase();
}

//* PHONE
function isInternational(phone: string): boolean {
  return phone.trimStart().startsWith("+");
}

// The form the backend saves: "010-1234-5678" and "+82 10-1234-5678" ->
// "01012345678", "+998 (90) 123.45.67" -> "+998901234567"
function normalizePhone(phone: string): string {
  return phone.replace(PHONE_SEPARATORS, "").replace(KOREAN_PREFIX, "0");
}

function isValidPhone(phone: string): boolean {
  return KOREAN_PHONE.test(phone) || FOREIGN_PHONE.test(phone);
}

// "01012345678" -> "010-1234-5678", "0212345678" -> "02-1234-5678".
// Also works for a half-typed number; anything too long stays without hyphens.
// A number starting with "+" is not changed
export function formatPhone(phone: string): string {
  if (isInternational(phone)) return phone;

  const digits = phone.replace(/\D/g, "");
  const areaLength = digits.startsWith("02") ? 2 : 3;
  const area = digits.slice(0, areaLength);
  const rest = digits.slice(areaLength);
  if (rest.length > 8) return digits;

  const middleLength = rest.length === 8 ? 4 : 3;
  const parts = [area, rest.slice(0, middleLength), rest.slice(middleLength)];
  return parts.filter(Boolean).join("-");
}

// Adds hyphens while typing at the end. Edits in the middle are left alone,
// because changing the text there would make the cursor jump. A number starting
// with "+" stays as typed
export function toPhoneInput(previous: string, next: string): string {
  if (isInternational(next)) return next;
  if (next.startsWith(previous)) return formatPhone(next);
  return next.replace(/[^\d-]/g, "");
}

//* FORM
export function toProfileFormValues(member: Member): ProfileFormValues {
  return {
    memberNick: member.memberNick,
    memberPhone: formatPhone(member.memberPhone ?? ""),
  };
}

// Only the fields that differ from the saved member; {} when nothing changed.
// An empty memberPhone removes the saved phone
export function getProfileChanges(
  member: Member,
  values: ProfileFormValues,
): ProfileChanges {
  const memberNick = values.memberNick.trim();
  const memberPhone = normalizePhone(values.memberPhone);
  const savedPhone = normalizePhone(member.memberPhone ?? "");

  return {
    ...(memberNick !== member.memberNick && { memberNick }),
    ...(memberPhone !== savedPhone && { memberPhone }),
  };
}

// The message to show, or null when the changes can be sent
export function validateProfileChanges({
  memberNick,
  memberPhone,
}: ProfileChanges): string | null {
  const nickError = memberNick === undefined ? null : validateNick(memberNick);
  if (nickError) return nickError;
  return memberPhone && !isValidPhone(memberPhone) ? PHONE_RULE : null;
}

import type { Member, ProfileChanges } from "@/lib/types/member";

export type ProfileFormValues = {
  memberNick: string;
  memberPhone: string; // as typed, with hyphens
};

export const NICK_MAX = 20;

// Same rules and messages as the backend
const NICK_MIN = 2;
const PHONE_FORMAT = /^0\d{8,10}$/;
const NICK_RULE = `Username must be ${NICK_MIN} to ${NICK_MAX} characters.`;
const PHONE_RULE = "Phone number must be 9 to 11 digits and start with 0.";

//* USERNAME
// Array.from keeps an emoji in one piece
export function getFirstLetter(memberNick: string): string {
  return (Array.from(memberNick.trim())[0] ?? "").toUpperCase();
}

//* PHONE
function toPhoneDigits(phone: string): string {
  return phone.replace(/\D/g, "");
}

// "01012345678" -> "010-1234-5678", "0212345678" -> "02-1234-5678".
// Also works for a half-typed number; anything too long stays without hyphens
export function formatPhone(phone: string): string {
  const digits = toPhoneDigits(phone);
  const areaLength = digits.startsWith("02") ? 2 : 3;
  const area = digits.slice(0, areaLength);
  const rest = digits.slice(areaLength);
  if (rest.length > 8) return digits;

  const middleLength = rest.length === 8 ? 4 : 3;
  const parts = [area, rest.slice(0, middleLength), rest.slice(middleLength)];
  return parts.filter(Boolean).join("-");
}

// Adds hyphens while typing at the end. Edits in the middle are left alone,
// because changing the text there would make the cursor jump
export function toPhoneInput(previous: string, next: string): string {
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
  const memberPhone = toPhoneDigits(values.memberPhone);
  const savedPhone = toPhoneDigits(member.memberPhone ?? "");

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
  if (memberNick !== undefined && !isValidNick(memberNick)) return NICK_RULE;
  if (memberPhone && !PHONE_FORMAT.test(memberPhone)) return PHONE_RULE;
  return null;
}

function isValidNick(nick: string): boolean {
  return nick.length >= NICK_MIN && nick.length <= NICK_MAX;
}

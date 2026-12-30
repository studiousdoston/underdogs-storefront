// Username and password rules, the same as in the backend's memberRules.ts.
// Each function returns the message to show, or null when the value is fine

export const NICK_MAX = 20;
export const PASSWORD_MIN = 8;

const NICK_MIN = 2;
const NICK_RULE = `Username must be ${NICK_MIN} to ${NICK_MAX} characters.`;

const PASSWORD_MAX_BYTES = 72; // the backend can't use anything after that
const PASSWORD_MISSING = "Please enter a password.";
const PASSWORD_TOO_SHORT = `Password must be at least ${PASSWORD_MIN} characters.`;
const PASSWORD_TOO_LONG =
  "This password is too long. Please choose a shorter one.";

const PASSWORDS_DIFFER = "Passwords do not match!";

function countBytes(text: string): number {
  return new TextEncoder().encode(text).length;
}

// Spaces around the username don't count; the backend removes them
export function validateNick(nick: string): string | null {
  const { length } = nick.trim();
  return length < NICK_MIN || length > NICK_MAX ? NICK_RULE : null;
}

// Only for new passwords, never for login: older members may have a shorter
// one. Spaces are part of the password, so it is never trimmed
export function validateNewPassword(
  password: string,
  repeated: string,
): string | null {
  if (!password.trim()) return PASSWORD_MISSING;
  if (password.length < PASSWORD_MIN) return PASSWORD_TOO_SHORT;
  if (countBytes(password) > PASSWORD_MAX_BYTES) return PASSWORD_TOO_LONG;
  if (password !== repeated) return PASSWORDS_DIFFER;
  return null;
}

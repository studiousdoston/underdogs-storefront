import { Messages } from "@/lib/config";
import { validateNewPassword, validateNick } from "@/lib/utils/memberRules";

export const AUTH_URL = "/auth";

export type AuthMode = "login" | "signup";

// Router state for /auth, set by the account drawer (AuthModal)
export type AuthRouteState = {
  mode?: AuthMode;
  from?: string; // pathname + search to return to; "/" when missing
  fromState?: unknown; // router state of that page
  likeProductId?: string; // a guest's heart click, liked after login or signup
};

export type AuthFormValues = {
  memberNick: string;
  memberEmail: string;
  memberPassword: string;
  confirmPassword: string;
};

function hasEmptyField(mode: AuthMode, values: AuthFormValues): boolean {
  const { memberNick, memberEmail, memberPassword, confirmPassword } = values;
  if (mode === "login") return !memberEmail || !memberPassword;
  return !memberNick || !memberEmail || !memberPassword || !confirmPassword;
}

// The message to show, or null when the form can be sent
export function getAuthFormError(
  mode: AuthMode,
  values: AuthFormValues,
): string | null {
  if (hasEmptyField(mode, values)) return Messages.error3;
  // Older members may have a shorter password, so login has no more checks
  if (mode === "login") return null;
  return (
    validateNick(values.memberNick) ??
    validateNewPassword(values.memberPassword, values.confirmPassword)
  );
}

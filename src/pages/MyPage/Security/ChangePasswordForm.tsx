import { useState, type FormEvent } from "react";
import Button from "@mui/joy/Button";
import Typography from "@mui/joy/Typography";
import { FormError } from "@/components/FormError";
import { getApiErrorMessage } from "@/lib/utils/apiError";
import { PASSWORD_MIN, validateNewPassword } from "@/lib/utils/memberRules";
import { useAppSelector } from "@/hooks";
import MemberService from "@/services/MemberService";
import { PasswordField } from "./PasswordField";
import styles from "./ChangePasswordForm.module.css";

const memberService = new MemberService();

const EMPTY_VALUES = {
  currentPassword: "",
  newPassword: "",
  repeatedPassword: "",
};

// Calls the service directly: a thunk would put the passwords in a Redux action
export function ChangePasswordForm() {
  const email = useAppSelector((state) => state.member.user?.memberEmail);
  const [values, setValues] = useState(EMPTY_VALUES);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [changed, setChanged] = useState(false);

  const { currentPassword, newPassword, repeatedPassword } = values;
  const hasEmptyField = !currentPassword || !newPassword || !repeatedPassword;

  function setField(field: keyof typeof EMPTY_VALUES, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    setChanged(false);
    setError(null); // it was about the old text
  }

  async function savePassword() {
    setSaving(true);
    try {
      await memberService.changePassword({ currentPassword, newPassword });
      setValues(EMPTY_VALUES);
      setChanged(true);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const invalid = validateNewPassword(newPassword, repeatedPassword);
    setError(invalid);
    if (!invalid) await savePassword();
  }

  return (
    // noValidate: our messages show inside the form instead of browser popups
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {/* Tells password managers which account this is; Chrome asks for it */}
      <input
        type="email"
        autoComplete="username"
        value={email ?? ""}
        readOnly
        tabIndex={-1}
        aria-hidden
        className={styles.hiddenEmail}
      />

      {/* Read-only while saving: success empties the fields */}
      <PasswordField
        label="Current password"
        value={currentPassword}
        onChange={(v) => setField("currentPassword", v)}
        autoComplete="current-password"
        readOnly={saving}
      />
      <PasswordField
        label="New password"
        value={newPassword}
        onChange={(v) => setField("newPassword", v)}
        autoComplete="new-password"
        readOnly={saving}
        helperText={`At least ${PASSWORD_MIN} characters`}
      />
      <PasswordField
        label="Repeat new password"
        value={repeatedPassword}
        onChange={(v) => setField("repeatedPassword", v)}
        autoComplete="new-password"
        readOnly={saving}
      />

      <FormError message={error} />

      <div className={styles.actions}>
        <Button
          type="submit"
          size="lg"
          loading={saving}
          disabled={hasEmptyField || saving}
        >
          Change password
        </Button>
        {changed && (
          <Typography
            level="body-sm"
            role="status"
            sx={{ color: "#2e7d32" }}
          >
            Password changed
          </Typography>
        )}
      </div>
    </form>
  );
}

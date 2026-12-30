import { useState, type FormEvent } from "react";
import Button from "@mui/joy/Button";
import Typography from "@mui/joy/Typography";
import { FormError } from "@/components/FormError";
import { FormField } from "@/components/FormField";
import {
  selectMemberUpdateKind,
  updateProfile,
} from "@/features/auth/memberSlice";
import { useAppDispatch, useAppSelector } from "@/hooks";
import type { Member } from "@/lib/types/member";
import { NICK_MAX } from "@/lib/utils/memberRules";
import {
  formatPhone,
  getProfileChanges,
  toPhoneInput,
  toProfileFormValues,
  validateProfileChanges,
  type ProfileFormValues,
} from "@/lib/utils/profile";
import { READABLE_FONT } from "@/theme";
import styles from "./ProfileForm.module.css";

type ProfileFormProps = {
  member: Member;
};

export function ProfileForm({ member }: ProfileFormProps) {
  const dispatch = useAppDispatch();
  const updateKind = useAppSelector(selectMemberUpdateKind);
  // Filled once: a new member object (e.g. after a photo upload) must not
  // reset unsaved text
  const [values, setValues] = useState(() => toProfileFormValues(member));
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const changes = getProfileChanges(member, values);
  const hasChanges = Object.keys(changes).length > 0;

  function setField(field: keyof ProfileFormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    setSaved(false);
    setError(null); // it was about the old text
  }

  // Not a change by the customer, so "Saved" stays
  function addPhoneHyphens() {
    setValues((prev) => ({
      ...prev,
      memberPhone: formatPhone(prev.memberPhone),
    }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const invalid = validateProfileChanges(changes);
    setError(invalid);
    if (invalid) return;

    const result = await dispatch(updateProfile(changes));
    if (updateProfile.fulfilled.match(result)) setSaved(true);
    else setError(result.payload ?? null);
  }

  return (
    // noValidate: our messages show inside the form instead of browser popups
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <FormField
        label="Username"
        value={values.memberNick}
        onChange={(v) => setField("memberNick", v)}
        required
        inputProps={{ autoComplete: "username", maxLength: NICK_MAX }}
      />
      <FormField
        label="Phone (optional)"
        value={values.memberPhone}
        onChange={(v) =>
          setField("memberPhone", toPhoneInput(values.memberPhone, v))
        }
        onBlur={addPhoneHyphens}
        placeholder="010-1234-5678"
        inputProps={{ inputMode: "tel", autoComplete: "tel" }}
      />
      <FormField
        label="Email"
        value={member.memberEmail}
        disabled
        helperText="You log in with this email, so it can't be changed."
      />

      <FormError message={error} />

      <div className={styles.actions}>
        <Button
          type="submit"
          size="lg"
          loading={updateKind === "profile"}
          disabled={!hasChanges || updateKind !== null}
        >
          Save changes
        </Button>
        {saved && !hasChanges && (
          <Typography
            level="body-sm"
            role="status"
            sx={{ color: "#2e7d32", fontFamily: READABLE_FONT }}
          >
            Saved
          </Typography>
        )}
      </div>
    </form>
  );
}

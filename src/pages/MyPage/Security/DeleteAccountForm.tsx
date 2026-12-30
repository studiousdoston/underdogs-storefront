import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import Button from "@mui/joy/Button";
import Typography from "@mui/joy/Typography";
import { FormError } from "@/components/FormError";
import { accountDeleted } from "@/features/auth/memberSlice";
import { useAppDispatch } from "@/hooks";
import { sweetTopSmallSuccessAlert } from "@/lib/sweetAlert";
import { getApiErrorMessage } from "@/lib/utils/apiError";
import MemberService from "@/services/MemberService";
import { HiddenEmail } from "./HiddenEmail";
import { PasswordField } from "./PasswordField";
import styles from "./DeleteAccountForm.module.css";

const memberService = new MemberService();

type DeleteAccountFormProps = {
  onKeep: () => void; // closes this step, which also forgets the password
};

// Calls the service directly: a thunk would put the password in a Redux action
export function DeleteAccountForm({ onKeep }: DeleteAccountFormProps) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  function changePassword(value: string) {
    setPassword(value);
    setError(null); // it was about the old text
  }

  function leaveStore() {
    navigate("/", { replace: true });
    dispatch(accountDeleted());
    sweetTopSmallSuccessAlert("Your account was deleted.");
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setDeleting(true);
    try {
      await memberService.deleteAccount(password);
    } catch (err) {
      setError(getApiErrorMessage(err));
      setDeleting(false);
      return;
    }
    leaveStore();
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <HiddenEmail />

      <Typography level="body-md">
        Type your password to delete your account for good.
      </Typography>
      <PasswordField
        label="Password"
        value={password}
        onChange={changePassword}
        autoComplete="current-password"
        readOnly={deleting}
        autoFocus
      />

      <FormError message={error} />

      <div className={styles.actions}>
        <Button
          type="submit"
          size="lg"
          color="danger"
          loading={deleting}
          disabled={!password || deleting}
        >
          Delete for good
        </Button>
        <Button
          type="button"
          size="lg"
          variant="outlined"
          color="neutral"
          disabled={deleting}
          onClick={onKeep}
        >
          Keep my account
        </Button>
      </div>
    </form>
  );
}

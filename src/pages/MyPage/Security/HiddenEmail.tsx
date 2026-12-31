import { useAppSelector } from "@/hooks";
import "@/css/globals.css";
import styles from "./HiddenEmail.module.css";

// Tells password managers which account a password form is for; Chrome asks for
// it (display: none could make browsers skip it). Skipped by Tab and screen readers
export function HiddenEmail() {
  const email = useAppSelector((state) => state.member.user?.memberEmail);

  return (
    <div className={styles.anchor}>
      <input
        type="email"
        autoComplete="username"
        value={email ?? ""}
        readOnly
        tabIndex={-1}
        aria-hidden
        className="visuallyHidden"
      />
    </div>
  );
}

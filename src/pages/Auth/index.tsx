import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Typography from "@mui/joy/Typography";
import Input from "@mui/joy/Input";
import Button from "@mui/joy/Button";
import styles from "./Auth.module.css";
import { LoginHelp } from "@/components/LoginHelp";
import { PasswordInput } from "@/components/PasswordInput";
import { useAppDispatch } from "@/hooks";
import { login, signup } from "../../features/auth/memberSlice";
import { likeProduct } from "@/features/like/likeSlice";
import {
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "@/lib/sweetAlert";
import {
  getAuthFormError,
  type AuthMode,
  type AuthRouteState,
} from "@/lib/utils/authForm";
import { Messages } from "@/lib/config";

// Same popup shape as the backend's errors
function showFormError(message: string) {
  return sweetErrorHandling({ response: { data: { message } } });
}

export default function Auth() {
  const location = useLocation();
  // Kept while switching Log in / Sign up or after a wrong password: only
  // local state changes, the router state stays
  const routeState = (location.state as AuthRouteState | null) ?? {};
  const initialMode = routeState.mode ?? "login";
  const [memberNick, setMemberNick] = useState("");
  const [memberEmail, setMemberEmail] = useState("");
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [memberPassword, setMemberPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  // Rejects with the backend message (a string) when login or signup fails
  async function submitCredentials() {
    if (mode === "login") {
      await dispatch(login({ memberEmail, memberPassword })).unwrap();
      sweetTopSmallSuccessAlert("Welcome back!");
      return;
    }
    await dispatch(
      signup({ memberNick, memberEmail, memberPassword }),
    ).unwrap();
    sweetTopSmallSuccessAlert("Account created!");
  }

  // Likes the remembered product once (not awaited: a failure shows the normal
  // like popup on the page they return to), then goes back; replace keeps
  // Back from returning to this form
  function returnAfterAuth() {
    if (routeState.likeProductId) {
      dispatch(likeProduct(routeState.likeProductId));
    }
    navigate(routeState.from ?? "/", {
      replace: true,
      state: routeState.fromState,
    });
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formError = getAuthFormError(mode, {
      memberNick,
      memberEmail,
      memberPassword,
      confirmPassword,
    });
    if (formError) return showFormError(formError);

    try {
      await submitCredentials();
    } catch (err) {
      // The form state is untouched, so everything typed stays
      return showFormError(typeof err === "string" ? err : Messages.error1);
    }
    returnAfterAuth();
  };

  return (
    <div className={styles.wrapper}>
      <Link to="/" className={styles.logo}>
        <Typography level="h4">UNDERDOGS</Typography>
      </Link>

      <div className={styles.card}>
        <Typography level="h4" className={styles.title}>
          {mode === "login" ? "Log in to your account" : "Create an account"}
        </Typography>
        <Typography level="body-sm" className={styles.subtitle}>
          {mode === "login"
            ? "Welcome back. Enter your details below."
            : "Get access to your orders, rewards, and more."}
        </Typography>

        <form className={styles.form} onSubmit={handleSubmit}>
          {mode === "signup" && (
            <Input
              placeholder="User Name"
              size="lg"
              className={styles.input}
              value={memberNick}
              onChange={(e) => setMemberNick(e.target.value)}
            />
          )}
          <Input
            placeholder="Email"
            type="email"
            autoComplete="email"
            size="lg"
            className={styles.input}
            value={memberEmail}
            onChange={(e) => setMemberEmail(e.target.value)}
          />
          <PasswordInput
            placeholder="Password"
            autoComplete={
              mode === "login" ? "current-password" : "new-password"
            }
            size="lg"
            className={styles.input}
            value={memberPassword}
            onChange={(e) => setMemberPassword(e.target.value)}
          />
          {mode === "signup" && (
            <PasswordInput
              placeholder="Confirm password"
              autoComplete="new-password"
              size="lg"
              className={styles.input}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          )}

          <Button
            size="lg"
            variant="solid"
            className={styles.submit}
            type="submit"
          >
            {mode === "login" ? "Log In" : "Sign Up"}
          </Button>
        </form>

        <Typography level="body-sm" className={styles.toggle}>
          {mode === "login" ? (
            <>
              Don't have an account?{" "}
              <span
                className={styles.toggleLink}
                onClick={() => setMode("signup")}
              >
                Sign up
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span
                className={styles.toggleLink}
                onClick={() => setMode("login")}
              >
                Log in
              </span>
            </>
          )}
        </Typography>
        <LoginHelp />
      </div>
    </div>
  );
}

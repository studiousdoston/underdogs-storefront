import { flushSync } from "react-dom";
import { X } from "lucide-react";
import Drawer from "@mui/joy/Drawer";
import Typography from "@mui/joy/Typography";
import Button from "@mui/joy/Button";
import IconButton from "@mui/joy/IconButton";
import { useAuthModal } from "../../../context/AuthModalContext";
import { MemberAvatar } from "@/components/MemberAvatar";
import { LoginHelp } from "@/components/LoginHelp";
import { NewsDot } from "@/components/NewsDot";
import styles from "./AuthModal.module.css";
import { useLocation, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/hooks";
import { reviewDraft } from "@/features/review/reviewDraft";
import { confirmLeaving, hasUnsavedChanges } from "@/lib/unsavedChanges";
import { logout } from "@/features/auth/memberSlice";
import type { NewsPage } from "@/lib/types/news";
import {
  AUTH_URL,
  type AuthMode,
  type AuthRouteState,
} from "@/lib/utils/authForm";
import {
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "@/lib/sweetAlert";

// The news that are found on My Page
const MY_PAGE_NEWS: NewsPage[] = ["reviews", "messages"];

export function AuthModal() {
  const { isOpen, close, likeProductId } = useAuthModal();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.member.user);

  // The Auth page returns to "from" and likes the remembered product, if any
  function goToAuth(mode: AuthMode) {
    const state: AuthRouteState = {
      mode,
      from: location.pathname + location.search,
      fromState: location.state,
      likeProductId: likeProductId ?? undefined,
    };
    close();
    navigate(AUTH_URL, { state });
  }

  // Account pages: close the menu, then open the page
  function goToPage(path: "/my-page" | "/orders" | "/likes") {
    close();
    navigate(path);
  }

  // The menu closes first: it would lie over the question. flushSync: at once,
  // else both hide the page from screen readers and it stays hidden
  async function mayLogOut(): Promise<boolean> {
    if (!hasUnsavedChanges()) return true;
    flushSync(close);
    return await confirmLeaving();
  }

  const handleLogout = async () => {
    if (!(await mayLogOut())) return;
    try {
      await dispatch(logout()).unwrap();
      reviewDraft.clear();
      sweetTopSmallSuccessAlert("Logged out");
      close();
    } catch (err) {
      await sweetErrorHandling(err);
    }
  };

  return (
    <Drawer
      anchor="left"
      open={isOpen}
      onClose={close}
      sx={{ "--Drawer-horizontalSize": "420px" }}
      slotProps={{
        backdrop: {
          sx: { backdropFilter: "none", backgroundColor: "rgba(0, 0, 0, 0.4)" },
        },
      }}
    >
      <div className={styles.dialog}>
        <div className={styles.header}>
          {/* The logo in its display font, as big as the title of the cart drawer */}
          <Typography
            level="h4"
            component="p"
            className={styles.logo}
            sx={{ fontSize: "lg" }}
          >
            UNDERDOGS
          </Typography>
          <IconButton variant="plain" size="sm" onClick={close}>
            <X size={20} className={styles.closeButton} />
          </IconButton>
        </div>

        {user ? (
          <>
            <div className={styles.greeting}>
              <MemberAvatar member={user} size={40} />
              {/* Not an h4: Bebas Neue would show the username in capitals */}
              <Typography level="title-lg" className={styles.name}>
                Hi, {user.memberNick}
              </Typography>
            </div>
            <Typography level="body-sm" className={styles.subtitle}>
              You're signed in to your account
            </Typography>
            <div className={styles.buttonGroup}>
              <Button
                size="lg"
                variant="outlined"
                onClick={() => goToPage("/my-page")}
              >
                <NewsDot label="My Page" pages={MY_PAGE_NEWS} />
              </Button>
              <Button
                size="lg"
                variant="outlined"
                onClick={() => goToPage("/orders")}
              >
                <NewsDot label="My orders" pages={["orders"]} />
              </Button>
              <Button
                size="lg"
                variant="outlined"
                onClick={() => goToPage("/likes")}
              >
                My likes
              </Button>
              <Button
                size="lg"
                variant="solid"
                color="danger"
                onClick={handleLogout}
              >
                Log Out
              </Button>
            </div>
          </>
        ) : (
          <>
            <Typography level="h4" className={styles.title}>
              Sign in to your account
            </Typography>
            <Typography level="body-sm" className={styles.subtitle}>
              Get access to your orders, rewards, and more
            </Typography>
            <div className={styles.buttonGroup}>
              <Button
                size="lg"
                variant="solid"
                className={styles.signUp}
                onClick={() => goToAuth("signup")}
              >
                Sign Up
              </Button>
              <Button
                size="lg"
                variant="outlined"
                className={styles.login}
                onClick={() => goToAuth("login")}
              >
                <span>Already have an account?</span> Log In
              </Button>
            </div>
            <LoginHelp />
          </>
        )}

        <Typography
          level="body-xs"
          className={styles.terms}
          sx={{ textWrap: "balance" }}
        >
          By signing in, you agree to our privacy policy and terms of service
        </Typography>
      </div>
    </Drawer>
  );
}

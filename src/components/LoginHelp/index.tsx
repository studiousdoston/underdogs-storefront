import { Link } from "react-router-dom";
import Typography from "@mui/joy/Typography";
import { useAuthModal } from "@/context/AuthModalContext";
import { MessageTopic } from "@/lib/enums/message.enum";
import { getContactUrl } from "@/lib/utils/contactUrl";
import styles from "./LoginHelp.module.css";

// In the account menu of guests and on the login page; closes the menu
export function LoginHelp() {
  const { close } = useAuthModal();

  return (
    <Typography
      level="body-sm"
      className={styles.help}
      sx={{ my: 2, color: "#666" }}
    >
      Can't log in?{" "}
      <Link
        to={getContactUrl(MessageTopic.ACCOUNT)}
        className={styles.link}
        onClick={close}
      >
        Contact us
      </Link>
    </Typography>
  );
}

import { Link } from "react-router-dom";
import Button from "@mui/joy/Button";
import { FormDone } from "@/components/FormDone";
import { MY_MESSAGES_URL } from "@/lib/utils/contactUrl";

type ContactSentProps = {
  guestEmail: string | null; // null: a customer wrote
};

export function ContactSent({ guestEmail }: ContactSentProps) {
  if (guestEmail) {
    return <FormDone text={`Thank you! We'll answer to ${guestEmail}.`} />;
  }
  return (
    <FormDone text="Thank you! You'll find our answer in My messages.">
      <Button component={Link} to={MY_MESSAGES_URL} size="lg">
        My messages
      </Button>
    </FormDone>
  );
}

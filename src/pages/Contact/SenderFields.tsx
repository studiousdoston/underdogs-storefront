import { FormField } from "@/components/FormField";
import type { ContactErrors, ContactFormValues } from "@/lib/types/message";
import type { Sender } from "./useSender";
import styles from "@/css/fieldPair.module.css";

type SenderFieldsProps = {
  sender: Sender;
  values: ContactFormValues;
  errors: ContactErrors;
  onChange: (field: "name" | "email", value: string) => void;
};

// What the two fields show; only a guest can type in them
function getShown(sender: Sender, { name, email }: ContactFormValues) {
  if (sender.kind === "guest") return { name, email };
  if (sender.kind === "checking") return { name: "", email: "" };
  const { memberNick, memberEmail } = sender.member;
  return { name: memberNick, email: memberEmail };
}

// Always both fields at the same place, so the login check moves nothing
export function SenderFields({
  sender,
  values,
  errors,
  onChange,
}: SenderFieldsProps) {
  const isGuest = sender.kind === "guest";
  const shown = getShown(sender, values);

  return (
    <div className={styles.fields}>
      <FormField
        label="Name"
        value={shown.name}
        onChange={(value) => onChange("name", value)}
        required={isGuest}
        disabled={!isGuest}
        error={isGuest ? errors.name : null}
        inputProps={{ autoComplete: "name" }}
      />
      <FormField
        label="Email"
        value={shown.email}
        onChange={(value) => onChange("email", value)}
        required={isGuest}
        disabled={!isGuest}
        error={isGuest ? errors.email : null}
        inputProps={{ autoComplete: "email", inputMode: "email" }}
      />
    </div>
  );
}

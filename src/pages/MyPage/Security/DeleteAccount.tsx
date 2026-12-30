import { useState } from "react";
import Button from "@mui/joy/Button";
import { MyPageSection } from "@/pages/MyPage/MyPageSection";
import { DeleteAccountForm } from "./DeleteAccountForm";

const DELETE_NOTE =
  "Your profile, addresses and likes will be deleted. Your past orders and their delivery addresses stay in our sales records. You can't undo this.";

// "start" is the first visit; "kept" is after "Keep my account"
type Step = "start" | "password" | "kept";

export function DeleteAccount() {
  const [step, setStep] = useState<Step>("start");

  return (
    <MyPageSection title="Delete account" note={DELETE_NOTE}>
      {step === "password" ? (
        <DeleteAccountForm onKeep={() => setStep("kept")} />
      ) : (
        // autoFocus: the focus comes back here when the password step closes
        <Button
          size="lg"
          variant="outlined"
          color="danger"
          autoFocus={step === "kept"}
          onClick={() => setStep("password")}
          sx={{ alignSelf: "flex-start" }}
        >
          Delete my account
        </Button>
      )}
    </MyPageSection>
  );
}

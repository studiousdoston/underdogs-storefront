import { MyPageSection } from "@/pages/MyPage/MyPageSection";
import { ChangePasswordForm } from "./ChangePasswordForm";

export function Security() {
  return (
    <MyPageSection title="Change password">
      <ChangePasswordForm />
    </MyPageSection>
  );
}

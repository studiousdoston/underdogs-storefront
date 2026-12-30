import { MyPageSection } from "@/pages/MyPage/MyPageSection";
import { ChangePasswordForm } from "./ChangePasswordForm";
import { DeleteAccount } from "./DeleteAccount";
import styles from "./Security.module.css";

export function Security() {
  return (
    <div className={styles.boxes}>
      <MyPageSection title="Change password">
        <ChangePasswordForm />
      </MyPageSection>
      <DeleteAccount />
    </div>
  );
}

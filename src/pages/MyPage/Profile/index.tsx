import Typography from "@mui/joy/Typography";
import { useAppSelector } from "@/hooks";
import { ProfileForm } from "./ProfileForm";
import { ProfilePhoto } from "./ProfilePhoto";
import styles from "./Profile.module.css";

export function Profile() {
  const user = useAppSelector((state) => state.member.user);
  if (!user) return null; // MyPage shows sections only to members

  return (
    <section className={styles.box}>
      <Typography level="h4" component="h3">
        Profile
      </Typography>
      <ProfilePhoto member={user} />
      <ProfileForm member={user} />
    </section>
  );
}

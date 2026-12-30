import { useAppSelector } from "@/hooks";
import { MyPageSection } from "../MyPageSection";
import { ProfileForm } from "./ProfileForm";
import { ProfilePhoto } from "./ProfilePhoto";

export function Profile() {
  const user = useAppSelector((state) => state.member.user);
  if (!user) return null; // MyPage shows sections only to members

  return (
    <MyPageSection title="Profile">
      <ProfilePhoto member={user} />
      <ProfileForm member={user} />
    </MyPageSection>
  );
}

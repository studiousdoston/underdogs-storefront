import Avatar from "@mui/joy/Avatar";
import type { Member } from "@/lib/types/member";
import { resolveImageUrl } from "@/lib/types/product";
import { getFirstLetter } from "@/lib/utils/profile";

type MemberAvatarProps = {
  member: Pick<Member, "memberNick" | "memberImage">;
  size: number; // px
};

// Round member photo. Joy's Avatar shows its children (the letter) when there
// is no src or the image can't be loaded. Hidden from screen readers: the
// username is always written nearby
export function MemberAvatar({ member, size }: MemberAvatarProps) {
  const { memberNick, memberImage } = member;

  return (
    <Avatar
      aria-hidden
      alt=""
      src={memberImage ? resolveImageUrl(memberImage) : undefined}
      sx={{
        width: size,
        height: size,
        fontSize: size * 0.45,
        color: "#fff",
        backgroundColor: "#111",
      }}
    >
      {getFirstLetter(memberNick)}
    </Avatar>
  );
}

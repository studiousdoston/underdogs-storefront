import { useState } from "react";
import Button from "@mui/joy/Button";
import Typography from "@mui/joy/Typography";
import { FormError } from "@/components/FormError";
import { MemberAvatar } from "@/components/MemberAvatar";
import {
  deletePhoto,
  selectMemberUpdateKind,
  uploadPhoto,
} from "@/features/auth/memberSlice";
import { useAppDispatch, useAppSelector } from "@/hooks";
import { sweetConfirmDialog } from "@/lib/sweetAlert";
import type { Member } from "@/lib/types/member";
import { validatePhoto } from "@/lib/utils/memberPhoto";
import { READABLE_FONT } from "@/theme";
import { PhotoPicker } from "./PhotoPicker";
import styles from "./ProfilePhoto.module.css";

type ProfilePhotoProps = {
  member: Member;
};

// Changes are saved immediately, without "Save changes"
export function ProfilePhoto({ member }: ProfilePhotoProps) {
  const dispatch = useAppDispatch();
  const updateKind = useAppSelector(selectMemberUpdateKind);
  const [error, setError] = useState<string | null>(null);

  async function handlePick(photo: File) {
    const invalid = validatePhoto(photo);
    setError(invalid);
    if (invalid) return;

    const result = await dispatch(uploadPhoto(photo));
    if (uploadPhoto.rejected.match(result)) setError(result.payload ?? null);
  }

  async function handleRemove() {
    const confirmed = await sweetConfirmDialog(
      "Remove your photo?",
      "The first letter of your username will be shown instead.",
      "Remove",
    );
    if (!confirmed) return;

    setError(null);
    const result = await dispatch(deletePhoto());
    if (deletePhoto.rejected.match(result)) setError(result.payload ?? null);
  }

  return (
    <div className={styles.photo}>
      <MemberAvatar member={member} size={96} />

      <div className={styles.controls}>
        <div className={styles.buttons}>
          <PhotoPicker
            label={member.memberImage ? "Change photo" : "Add a photo"}
            loading={updateKind === "uploadPhoto"}
            disabled={updateKind !== null}
            onPick={handlePick}
          />
          {member.memberImage && (
            <Button
              variant="plain"
              color="danger"
              loading={updateKind === "deletePhoto"}
              disabled={updateKind !== null}
              onClick={handleRemove}
            >
              Remove
            </Button>
          )}
        </div>
        <Typography level="body-sm" sx={{ fontFamily: READABLE_FONT }}>
          JPG, PNG or WebP, up to 5 MB
        </Typography>
        <FormError message={error} />
      </div>
    </div>
  );
}

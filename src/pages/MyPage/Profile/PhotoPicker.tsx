import { useRef, type ChangeEvent } from "react";
import Button from "@mui/joy/Button";
import { PHOTO_ACCEPT } from "@/lib/utils/memberPhoto";

type PhotoPickerProps = {
  label: string;
  loading: boolean;
  disabled: boolean;
  onPick: (photo: File) => void;
};

// Button that opens the file picker of a hidden file input
export function PhotoPicker({
  label,
  loading,
  disabled,
  onPick,
}: PhotoPickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const photo = e.target.files?.[0];
    e.target.value = ""; // else choosing the same file again fires no change
    if (photo) onPick(photo);
  }

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept={PHOTO_ACCEPT}
        aria-label={label}
        hidden
        onChange={handleChange}
      />
      <Button
        variant="outlined"
        loading={loading}
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
      >
        {label}
      </Button>
    </>
  );
}

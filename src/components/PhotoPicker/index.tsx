import { useRef, type ChangeEvent, type Ref } from "react";
import Button from "@mui/joy/Button";

type PhotoPickerProps = {
  label: string;
  accept: string; // file types, see getPhotoAccept
  multiple?: boolean;
  loading?: boolean;
  disabled?: boolean;
  buttonRef?: Ref<HTMLButtonElement>; // e.g. to focus the button
  onPick: (photos: File[]) => void; // never empty
};

// Button that opens the file picker of a hidden file input
export function PhotoPicker({
  label,
  accept,
  multiple = false,
  loading = false,
  disabled = false,
  buttonRef,
  onPick,
}: PhotoPickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const photos = Array.from(e.target.files ?? []);
    e.target.value = ""; // else choosing the same file again fires no change
    if (photos.length > 0) onPick(photos);
  }

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        aria-label={label}
        hidden
        onChange={handleChange}
      />
      <Button
        ref={buttonRef}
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

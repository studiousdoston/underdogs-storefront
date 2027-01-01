import type { InputHTMLAttributes, Ref } from "react";
import FormControl from "@mui/joy/FormControl";
import FormLabel from "@mui/joy/FormLabel";
import Input from "@mui/joy/Input";
import { FieldNote } from "@/components/FieldNote";

type FormFieldProps = {
  label: string;
  value: string;
  onChange?: (value: string) => void; // left out for a disabled field
  onBlur?: () => void;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  helperText?: string; // small text under the input
  error?: string | null; // red, in place of helperText
  inputProps?: Pick<
    InputHTMLAttributes<HTMLInputElement>,
    "inputMode" | "autoComplete" | "maxLength"
  >;
  inputRef?: Ref<HTMLInputElement>; // e.g. to focus the field
};

// FormControl links the label to the input, so tapping the label focuses it
export function FormField({
  label,
  value,
  onChange,
  onBlur,
  required = false,
  disabled = false,
  placeholder,
  helperText,
  error,
  inputProps,
  inputRef,
}: FormFieldProps) {
  const isInvalid = Boolean(error);

  return (
    <FormControl required={required} disabled={disabled} error={isInvalid}>
      <FormLabel>{label}</FormLabel>
      <Input
        size="lg"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange?.(e.target.value)}
        onBlur={onBlur}
        slotProps={{
          input: {
            ...inputProps,
            ref: inputRef,
            "aria-invalid": isInvalid || undefined,
          },
        }}
      />
      <FieldNote error={error} text={helperText} />
    </FormControl>
  );
}

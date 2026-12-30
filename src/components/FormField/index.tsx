import type { InputHTMLAttributes, Ref } from "react";
import FormControl from "@mui/joy/FormControl";
import FormHelperText from "@mui/joy/FormHelperText";
import FormLabel from "@mui/joy/FormLabel";
import Input from "@mui/joy/Input";
import { READABLE_FONT } from "@/theme";

type FormFieldProps = {
  label: string;
  value: string;
  onChange?: (value: string) => void; // left out for a disabled field
  onBlur?: () => void;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  helperText?: string; // small text under the input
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
  inputProps,
  inputRef,
}: FormFieldProps) {
  return (
    <FormControl required={required} disabled={disabled}>
      <FormLabel>{label}</FormLabel>
      <Input
        size="lg"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange?.(e.target.value)}
        onBlur={onBlur}
        slotProps={{ input: { ...inputProps, ref: inputRef } }}
        sx={{ fontFamily: READABLE_FONT }}
      />
      {helperText && (
        <FormHelperText sx={{ fontFamily: READABLE_FONT }}>
          {helperText}
        </FormHelperText>
      )}
    </FormControl>
  );
}

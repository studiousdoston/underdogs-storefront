import type { InputHTMLAttributes } from "react";
import FormControl from "@mui/joy/FormControl";
import FormLabel from "@mui/joy/FormLabel";
import Input from "@mui/joy/Input";
import { READABLE_FONT } from "@/theme";

type AddressFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  inputProps?: Pick<
    InputHTMLAttributes<HTMLInputElement>,
    "inputMode" | "autoComplete" | "maxLength"
  >;
};

// FormControl links the label to the input, so tapping the label focuses it
export function AddressField({
  label,
  value,
  onChange,
  required = false,
  inputProps,
}: AddressFieldProps) {
  return (
    <FormControl required={required}>
      <FormLabel>{label}</FormLabel>
      <Input
        size="lg"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        slotProps={{ input: inputProps }}
        sx={{ fontFamily: READABLE_FONT }}
      />
    </FormControl>
  );
}

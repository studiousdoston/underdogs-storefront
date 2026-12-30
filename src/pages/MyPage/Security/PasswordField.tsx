import FormControl from "@mui/joy/FormControl";
import FormHelperText from "@mui/joy/FormHelperText";
import FormLabel from "@mui/joy/FormLabel";
import { PasswordInput } from "@/components/PasswordInput";
import { READABLE_FONT } from "@/theme";

type PasswordFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete: "current-password" | "new-password";
  readOnly: boolean;
  helperText?: string; // small text under the input
};

// FormControl links the label and the helper text to the input
export function PasswordField({
  label,
  value,
  onChange,
  autoComplete,
  readOnly,
  helperText,
}: PasswordFieldProps) {
  return (
    <FormControl required>
      <FormLabel>{label}</FormLabel>
      <PasswordInput
        size="lg"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        readOnly={readOnly}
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

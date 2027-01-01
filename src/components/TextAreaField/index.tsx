import FormControl from "@mui/joy/FormControl";
import FormHelperText from "@mui/joy/FormHelperText";
import FormLabel from "@mui/joy/FormLabel";
import Textarea from "@mui/joy/Textarea";
import { getTextLength } from "@/lib/utils/textLength";

type TextAreaFieldProps = {
  label: string;
  value: string;
  onChange: (text: string) => void;
  maxLength: number;
  placeholder?: string;
  required?: boolean;
  error?: string | null;
};

// A long text with a counter. The limit is not set on the textarea: it would
// cut off a pasted text without a word. The counter turns red instead, and the
// form says why it can't be sent
export function TextAreaField({
  label,
  value,
  onChange,
  maxLength,
  placeholder,
  required = false,
  error,
}: TextAreaFieldProps) {
  const length = getTextLength(value);
  const isInvalid = Boolean(error) || length > maxLength;

  return (
    <FormControl required={required} error={isInvalid}>
      <FormLabel>{label}</FormLabel>
      <Textarea
        size="lg"
        minRows={5}
        maxRows={14}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        slotProps={{ textarea: { "aria-invalid": isInvalid || undefined } }}
      />
      <FormHelperText>
        {error && `${error} `}
        {length} of {maxLength}
      </FormHelperText>
    </FormControl>
  );
}

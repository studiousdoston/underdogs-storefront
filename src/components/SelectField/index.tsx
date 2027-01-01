import FormControl from "@mui/joy/FormControl";
import FormLabel from "@mui/joy/FormLabel";
import Option from "@mui/joy/Option";
import Select from "@mui/joy/Select";
import { FieldNote } from "@/components/FieldNote";
import styles from "./SelectField.module.css";

export type SelectOption<T extends string = string> = {
  value: T;
  name: string;
};

type SelectFieldProps<T extends string> = {
  label: string;
  value: T | null; // null: nothing chosen yet, the placeholder shows
  options: SelectOption<T>[];
  onChange: (value: T) => void;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  error?: string | null;
};

// A label with a list to choose from
export function SelectField<T extends string>({
  label,
  value,
  options,
  onChange,
  placeholder,
  required = false,
  disabled = false,
  error,
}: SelectFieldProps<T>) {
  const isInvalid = Boolean(error);

  return (
    <FormControl required={required} disabled={disabled} error={isInvalid}>
      <FormLabel>{label}</FormLabel>
      <Select
        size="lg"
        value={value}
        placeholder={placeholder}
        onChange={(_, next) => next !== null && onChange(next)}
        slotProps={{
          button: {
            "aria-invalid": isInvalid || undefined,
            className: styles.button,
          },
          listbox: { className: styles.list },
        }}
      >
        {options.map((option) => (
          <Option key={option.value} value={option.value}>
            {option.name}
          </Option>
        ))}
      </Select>
      <FieldNote error={error} />
    </FormControl>
  );
}

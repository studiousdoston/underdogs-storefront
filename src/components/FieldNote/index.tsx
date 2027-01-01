import FormHelperText from "@mui/joy/FormHelperText";

type FieldNoteProps = {
  error?: string | null;
  text?: string;
};

// The small text under a field, inside its FormControl: the error if there is
// one. Screen readers read it with the field
export function FieldNote({ error, text }: FieldNoteProps) {
  const note = error ?? text;
  return note ? <FormHelperText>{note}</FormHelperText> : null;
}

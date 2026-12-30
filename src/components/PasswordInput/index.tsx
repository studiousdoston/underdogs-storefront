import { useState } from "react";
import Input, { type InputProps } from "@mui/joy/Input";
import IconButton from "@mui/joy/IconButton";
import { Eye, EyeOff } from "lucide-react";

// Same as Joy's Input; the type and the right-side button are set here
type PasswordInputProps = Omit<InputProps, "type" | "endDecorator">;

// Password field with a show/hide button on the right, hidden by default.
// Each field keeps its own visibility; the typed text stays with the parent.
export function PasswordInput(props: PasswordInputProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <Input
      {...props}
      type={isVisible ? "text" : "password"}
      endDecorator={
        <IconButton
          type="button"
          variant="plain"
          color="neutral"
          aria-label={isVisible ? "Hide password" : "Show password"}
          onClick={() => setIsVisible((visible) => !visible)}
        >
          {isVisible ? <EyeOff size={20} /> : <Eye size={20} />}
        </IconButton>
      }
    />
  );
}

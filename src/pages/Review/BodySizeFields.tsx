import Typography from "@mui/joy/Typography";
import { FormField } from "@/components/FormField";
import styles from "./BodySizeFields.module.css";

type BodySizeFieldsProps = {
  height: string;
  weight: string;
  onChange: (field: "height" | "weight", value: string) => void;
};

const NUMBER_INPUT = { inputMode: "numeric", autoComplete: "off" } as const;

export function BodySizeFields({
  height,
  weight,
  onChange,
}: BodySizeFieldsProps) {
  return (
    <div>
      <div className={styles.fields}>
        <FormField
          label="Height in cm (optional)"
          value={height}
          onChange={(value) => onChange("height", value)}
          inputProps={NUMBER_INPUT}
        />
        <FormField
          label="Weight in kg (optional)"
          value={weight}
          onChange={(value) => onChange("weight", value)}
          inputProps={NUMBER_INPUT}
        />
      </div>
      <Typography level="body-sm" sx={{ mt: 1 }}>
        Helps others to choose their size. Everybody can see these numbers next
        to your review.
      </Typography>
    </div>
  );
}

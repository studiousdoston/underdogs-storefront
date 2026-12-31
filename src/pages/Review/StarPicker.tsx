import { useState } from "react";
import { Star } from "lucide-react";
import Typography from "@mui/joy/Typography";
import { getRatingName, RATINGS } from "@/lib/utils/reviewRating";
import styles from "./StarPicker.module.css";

type StarPickerProps = {
  value: number | null;
  onChange: (rating: number) => void;
};

// 5 big star buttons. Radio inputs inside: Tab enters the group, the arrow keys
// choose, and screen readers say "4 stars, Good"
export function StarPicker({ value, onChange }: StarPickerProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const shown = hovered ?? value ?? 0;

  return (
    <div>
      <Typography level="title-md" id="stars-label" sx={{ mb: 0.5 }}>
        Your rating
      </Typography>
      <div className={styles.picker}>
        <div
          className={styles.stars}
          role="radiogroup"
          aria-labelledby="stars-label"
          aria-required
          onMouseLeave={() => setHovered(null)}
        >
          {RATINGS.map((rating) => (
            <label
              key={rating}
              className={`${styles.star} ${rating <= shown ? styles.filled : ""}`}
              onMouseEnter={() => setHovered(rating)}
            >
              <input
                type="radio"
                name="rating"
                className="visuallyHidden"
                checked={value === rating}
                aria-label={`${rating} ${rating === 1 ? "star" : "stars"}, ${getRatingName(rating)}`}
                onChange={() => onChange(rating)}
              />
              <Star size={36} strokeWidth={1.25} fill="currentColor" />
            </label>
          ))}
        </div>
        <Typography level="body-md">
          {shown ? getRatingName(shown) : "Choose 1 to 5 stars"}
        </Typography>
      </div>
    </div>
  );
}

export const RATINGS = [1, 2, 3, 4, 5] as const;
export const MAX_RATING = RATINGS.length;

const RATING_NAMES: Record<number, string> = {
  1: "Bad",
  2: "Not so good",
  3: "Okay",
  4: "Good",
  5: "Very good",
};

export function getRatingName(rating: number): string {
  return RATING_NAMES[rating] ?? "";
}

import type { Person } from "@/lib/types/catalog";

export type PersonChoice = Person | "all";

// The choices for FilterButtons
export const PERSON_OPTIONS: { value: PersonChoice; name: string }[] = [
  { value: "all", name: "All" },
  { value: "men", name: "Men" },
  { value: "women", name: "Women" },
];

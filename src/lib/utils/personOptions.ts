import type { Person } from "@/lib/types/catalog";

export type PersonChoice = Person | "all";

// The choices for FilterButtons: only people, and with "All"
export const PEOPLE_OPTIONS: { value: Person; name: string }[] = [
  { value: "men", name: "Men" },
  { value: "women", name: "Women" },
];
export const PERSON_OPTIONS: { value: PersonChoice; name: string }[] = [
  { value: "all", name: "All" },
  ...PEOPLE_OPTIONS,
];

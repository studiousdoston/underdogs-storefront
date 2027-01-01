import type { FilterOption } from "@/components/FilterButtons";
import { useShopWords } from "@/features/menu/useShopWords";
import { PERSON_OPTIONS, type PersonChoice } from "@/lib/utils/personOptions";

// All, Men and Women; Women only if the store has something for them
export function usePersonOptions(): FilterOption<PersonChoice>[] {
  const words = useShopWords();

  return PERSON_OPTIONS.flatMap((option) => {
    if (option.value === "all") return [option];
    const found = words.find(({ word }) => word === option.value);
    return found ? [{ ...option, isWaiting: found.isWaiting }] : [];
  });
}

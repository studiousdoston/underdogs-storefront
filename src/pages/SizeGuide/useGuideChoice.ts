import { useState } from "react";
import type { Person } from "@/lib/types/catalog";
import type { CategorySizeGuide, SizeGuidePlace } from "@/lib/types/sizeGuide";
import {
  getPeopleWithGuides,
  getPersonGuides,
  pickPlace,
} from "@/lib/utils/sizeGuideList";

// Men or Women, and the category. Another person keeps the category if it has
// tables there, else the first one is chosen
export function useGuideChoice(guides: CategorySizeGuide[]) {
  const [person, setPerson] = useState<Person>(
    () => getPeopleWithGuides(guides)[0]?.value ?? "men",
  );
  const [chosen, setChosen] = useState<SizeGuidePlace | null>(null);
  const personGuides = getPersonGuides(guides, person);
  const place = pickPlace(personGuides, chosen);

  function choosePerson(next: Person) {
    setPerson(next);
    setChosen(pickPlace(getPersonGuides(guides, next), place));
  }

  return { person, place, personGuides, choosePerson, choosePlace: setChosen };
}

import Typography from "@mui/joy/Typography";
import { FilterButtons } from "@/components/FilterButtons";
import { SIZE_GUIDE } from "@/lib/texts/sizeGuide";
import type { CategorySizeGuide } from "@/lib/types/sizeGuide";
import { useLengthUnit } from "@/lib/useLengthUnit";
import { UNIT_OPTIONS } from "@/lib/utils/sizeGuide";
import {
  getGuideGroups,
  getPeopleWithGuides,
  getPlaceGuides,
} from "@/lib/utils/sizeGuideList";
import { CategoryGroup } from "./CategoryGroup";
import { CategoryTables } from "./CategoryTables";
import { useGuideChoice } from "./useGuideChoice";
import styles from "./SizeGuides.module.css";

type SizeGuidesProps = {
  guides: CategorySizeGuide[];
};

// Person and unit above, categories left, the tables of one category right
export function SizeGuides({ guides }: SizeGuidesProps) {
  const { unit, changeUnit } = useLengthUnit();
  const { person, place, personGuides, choosePerson, choosePlace } =
    useGuideChoice(guides);

  if (guides.length === 0)
    return <Typography level="body-md">{SIZE_GUIDE.empty}</Typography>;

  return (
    <>
      <div className={styles.switches}>
        <FilterButtons
          label="Made for"
          options={getPeopleWithGuides(guides)}
          value={person}
          onChange={choosePerson}
        />
        <FilterButtons
          label="Unit"
          options={UNIT_OPTIONS}
          value={unit}
          onChange={changeUnit}
        />
      </div>
      <div className={styles.columns}>
        <nav className={styles.categories} aria-label="Categories">
          {getGuideGroups(personGuides).map(({ type, name, options }) => (
            <CategoryGroup
              key={type}
              name={name}
              options={options}
              value={place.type === type ? place.category : null}
              onChange={(category) => choosePlace({ type, category })}
            />
          ))}
        </nav>
        <CategoryTables
          guides={getPlaceGuides(personGuides, place)}
          category={place.category}
          unit={unit}
        />
      </div>
    </>
  );
}

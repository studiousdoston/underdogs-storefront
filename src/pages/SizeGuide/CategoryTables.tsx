import Typography from "@mui/joy/Typography";
import { SizeGuideTable } from "@/components/SizeGuideTable";
import { SIZE_GUIDE } from "@/lib/texts/sizeGuide";
import { isShoesCategory } from "@/lib/types/product";
import type { CategorySizeGuide } from "@/lib/types/sizeGuide";
import { getMeasureNote, type LengthUnit } from "@/lib/utils/sizeGuide";
import styles from "./SizeGuides.module.css";

type CategoryTablesProps = {
  guides: CategorySizeGuide[]; // two with a unisex table beside the own one
  category: string;
  unit: LengthUnit;
};

export function CategoryTables(props: CategoryTablesProps) {
  const { guides, category, unit } = props;

  return (
    <div className={styles.tables}>
      {guides.map((guide) => (
        <section key={guide.gender}>
          <Typography level="title-lg" component="h3" sx={{ mb: 1 }}>
            {guide.title}
          </Typography>
          <SizeGuideTable guide={guide} unit={unit} label={guide.title} />
        </section>
      ))}
      <div>
        <Typography level="body-sm">
          {getMeasureNote(isShoesCategory(category), unit)}
        </Typography>
        <Typography level="body-sm">{SIZE_GUIDE.note}</Typography>
      </div>
    </div>
  );
}

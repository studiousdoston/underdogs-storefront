import Typography from "@mui/joy/Typography";
import { FilterOptions } from "@/components/FilterSidebar/FilterOptions";

type CategoryGroupProps = {
  name: string; // "Clothes"
  options: { value: string; name: string }[];
  value: string | null; // null: the chosen category is in the other group
  onChange: (category: string) => void;
};

export function CategoryGroup(props: CategoryGroupProps) {
  const { name, options, value, onChange } = props;

  return (
    <div>
      <Typography level="title-md" component="h3">
        {name}
      </Typography>
      <FilterOptions<string | null>
        options={options}
        value={value}
        onChange={(category) => category && onChange(category)}
      />
    </div>
  );
}

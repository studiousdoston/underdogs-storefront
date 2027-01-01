import Button from "@mui/joy/Button";
import Typography from "@mui/joy/Typography";
import { formatProductCount } from "@/lib/utils/shopFilters";
import styles from "./ProductListing.module.css";

type ListingHeaderProps = {
  total: number | null; // null: not known (yet)
  loading: boolean;
  onClear: (() => void) | null; // null: no filter is on
};

// "30 products" and "Clear filters" above the list
export function ListingHeader({ total, loading, onClear }: ListingHeaderProps) {
  const loadingText = loading ? "Loading..." : "";

  return (
    <div className={styles.header}>
      <Typography level="body-md" role="status">
        {total === null ? loadingText : formatProductCount(total)}
      </Typography>
      {onClear && (
        <Button size="sm" variant="outlined" color="neutral" onClick={onClear}>
          Clear filters
        </Button>
      )}
    </div>
  );
}

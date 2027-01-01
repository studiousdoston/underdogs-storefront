import { ListArea } from "@/components/ListArea";
import { LoadError } from "@/components/LoadError";
import { TextSkeleton } from "@/components/Loader/TextSkeleton";
import { useCountries } from "@/lib/useCountries";
import { useListPosition } from "@/lib/useListPosition";
import { useRetryFocus } from "@/lib/useRetryFocus";
import { getCountryName } from "@/lib/utils/country";
import styles from "./Shipping.module.css";

// The countries we ship to, in the order of the store
export function CountryList() {
  const { countries, loading, retry } = useCountries();
  const { areaRef, handleRetry } = useRetryFocus(retry);
  const returnHeight = useListPosition(areaRef, loading);

  return (
    <ListArea
      ref={areaRef}
      minHeight={loading ? returnHeight : undefined}
      label="Countries"
      loading={loading}
    >
      {loading ? (
        <TextSkeleton lines={3} />
      ) : countries ? (
        <ul className={styles.countries}>
          {countries.map((country) => (
            <li key={country}>{getCountryName(country)}</li>
          ))}
        </ul>
      ) : (
        <LoadError what="the countries" onRetry={handleRetry} />
      )}
    </ListArea>
  );
}

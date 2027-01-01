import { SelectField, type SelectOption } from "@/components/SelectField";
import { useCountries } from "@/lib/useCountries";
import { getCountryName } from "@/lib/utils/country";
import { CountriesError } from "./CountriesError";

type CountrySelectProps = {
  value: string;
  onChange: (country: string) => void;
};

// The current country is always an option, also while the list isn't loaded
function getOptions(countries: string[] | null, current: string): SelectOption[] {
  const all = countries?.includes(current)
    ? countries
    : [current, ...(countries ?? [])];
  return all.map((country) => ({
    value: country,
    name: getCountryName(country),
  }));
}

export function CountrySelect({ value, onChange }: CountrySelectProps) {
  const { countries, failed, loading, retry } = useCountries();

  return (
    <>
      <SelectField
        label="Country"
        required
        value={value}
        options={getOptions(countries, value)}
        onChange={onChange}
      />
      {failed && <CountriesError retrying={loading} onRetry={retry} />}
    </>
  );
}

import FormControl from "@mui/joy/FormControl";
import FormLabel from "@mui/joy/FormLabel";
import Option from "@mui/joy/Option";
import Select from "@mui/joy/Select";
import { getCountryName } from "@/lib/utils/country";
import { READABLE_FONT } from "@/theme";
import { CountriesError } from "./CountriesError";
import { useCountries } from "./useCountries";

type CountrySelectProps = {
  value: string;
  onChange: (country: string) => void;
};

// The current country is always an option, also while the list isn't loaded
function getOptions(countries: string[] | null, current: string): string[] {
  if (!countries) return [current];
  return countries.includes(current) ? countries : [current, ...countries];
}

export function CountrySelect({ value, onChange }: CountrySelectProps) {
  const { countries, failed, loading, retry } = useCountries();

  return (
    <>
      <FormControl required>
        <FormLabel>Country</FormLabel>
        <Select
          size="lg"
          value={value}
          onChange={(_, country) => country && onChange(country)}
          slotProps={{ listbox: { sx: { fontFamily: READABLE_FONT } } }}
          sx={{ fontFamily: READABLE_FONT }}
        >
          {getOptions(countries, value).map((country) => (
            <Option key={country} value={country}>
              {getCountryName(country)}
            </Option>
          ))}
        </Select>
      </FormControl>
      {failed && <CountriesError retrying={loading} onRetry={retry} />}
    </>
  );
}

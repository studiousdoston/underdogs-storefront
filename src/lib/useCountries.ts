import { useLoaded } from "@/lib/useLoaded";
import SettingService from "@/services/SettingService";

const settingService = new SettingService();
const loadCountries = () => settingService.getCountries();

// The countries we ship to; null until they are loaded
export function useCountries() {
  const { data, ...rest } = useLoaded(loadCountries);
  return { countries: data, ...rest };
}

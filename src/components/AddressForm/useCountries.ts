import { useCallback, useEffect, useState } from "react";
import SettingService from "@/services/SettingService";

const settingService = new SettingService();

// The answer of one request; attempt says which request it belongs to
type CountriesResult = {
  attempt: number;
  countries: string[] | null; // null when loading failed
};

async function loadCountries(attempt: number): Promise<CountriesResult> {
  try {
    return { attempt, countries: await settingService.getCountries() };
  } catch {
    return { attempt, countries: null };
  }
}

// The countries we ship to; null until they are loaded
export function useCountries() {
  const [attempt, setAttempt] = useState(0); // bumped by retry()
  const [result, setResult] = useState<CountriesResult | null>(null);

  useEffect(() => {
    let current = true;
    loadCountries(attempt).then((answer) => {
      if (current) setResult(answer);
    });
    return () => {
      current = false;
    };
  }, [attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  return {
    countries: result?.countries ?? null,
    failed: result !== null && result.countries === null, // also while retrying
    loading: result?.attempt !== attempt,
    retry,
  };
}

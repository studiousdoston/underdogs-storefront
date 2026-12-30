export const DEFAULT_COUNTRY = "KR"; // also for addresses without a country

const COUNTRY_NAMES = new Intl.DisplayNames(["en"], { type: "region" });

export function isKorea(country: string): boolean {
  return country === DEFAULT_COUNTRY;
}

// "JP" -> "Japan"; a missing country is South Korea
export function getCountryName(country: string = DEFAULT_COUNTRY): string {
  return COUNTRY_NAMES.of(country) ?? country;
}

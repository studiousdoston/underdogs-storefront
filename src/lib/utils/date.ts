// No timeZone option: the browser formats in the customer's own time zone
const DATE_FORMAT = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

// ISO date -> "30 December 2026"
export function formatDate(isoDate: string): string {
  return DATE_FORMAT.format(new Date(isoDate));
}

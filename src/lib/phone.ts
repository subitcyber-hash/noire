// Country dial codes + valid national-number lengths (digits after the country
// code, without the leading trunk "0"). Lengths are deliberately a little
// lenient; unknown countries fall back to 6–12 digits.

export interface Country {
  iso: string;
  name: string;
  dial: string; // digits only, no "+"
  len?: [number, number];
  example?: string;
  keepZero?: boolean; // national numbers that genuinely start with 0 (e.g. Italy)
}

export const COUNTRIES: Country[] = [
  { iso: "BD", name: "Bangladesh", dial: "880", len: [10, 10], example: "1712 345678" },
  { iso: "IN", name: "India", dial: "91", len: [10, 10], example: "98765 43210" },
  { iso: "PK", name: "Pakistan", dial: "92", len: [10, 10], example: "301 2345678" },
  { iso: "LK", name: "Sri Lanka", dial: "94", len: [9, 9], example: "71 234 5678" },
  { iso: "NP", name: "Nepal", dial: "977", len: [10, 10], example: "98 1234 5678" },
  { iso: "BT", name: "Bhutan", dial: "975", len: [8, 8] },
  { iso: "MV", name: "Maldives", dial: "960", len: [7, 7] },
  { iso: "AF", name: "Afghanistan", dial: "93", len: [9, 9] },
  { iso: "US", name: "United States", dial: "1", len: [10, 10], example: "503 555 0148" },
  { iso: "CA", name: "Canada", dial: "1", len: [10, 10], example: "416 555 0123" },
  { iso: "GB", name: "United Kingdom", dial: "44", len: [9, 10], example: "7400 123456" },
  { iso: "IE", name: "Ireland", dial: "353", len: [8, 9] },
  { iso: "AE", name: "United Arab Emirates", dial: "971", len: [8, 9], example: "50 123 4567" },
  { iso: "SA", name: "Saudi Arabia", dial: "966", len: [9, 9], example: "50 123 4567" },
  { iso: "QA", name: "Qatar", dial: "974", len: [8, 8] },
  { iso: "KW", name: "Kuwait", dial: "965", len: [8, 8] },
  { iso: "OM", name: "Oman", dial: "968", len: [8, 8] },
  { iso: "BH", name: "Bahrain", dial: "973", len: [8, 8] },
  { iso: "TR", name: "Türkiye", dial: "90", len: [10, 10] },
  { iso: "EG", name: "Egypt", dial: "20", len: [9, 10] },
  { iso: "IL", name: "Israel", dial: "972", len: [8, 9] },
  { iso: "IR", name: "Iran", dial: "98", len: [10, 10] },
  { iso: "IQ", name: "Iraq", dial: "964", len: [10, 10] },
  { iso: "JO", name: "Jordan", dial: "962", len: [8, 9] },
  { iso: "LB", name: "Lebanon", dial: "961", len: [7, 8] },
  { iso: "ZA", name: "South Africa", dial: "27", len: [9, 9] },
  { iso: "NG", name: "Nigeria", dial: "234", len: [10, 10] },
  { iso: "KE", name: "Kenya", dial: "254", len: [9, 9] },
  { iso: "GH", name: "Ghana", dial: "233", len: [9, 9] },
  { iso: "ET", name: "Ethiopia", dial: "251", len: [9, 9] },
  { iso: "MA", name: "Morocco", dial: "212", len: [9, 9] },
  { iso: "DZ", name: "Algeria", dial: "213", len: [9, 9] },
  { iso: "DE", name: "Germany", dial: "49", len: [10, 11] },
  { iso: "FR", name: "France", dial: "33", len: [9, 9], example: "6 12 34 56 78" },
  { iso: "IT", name: "Italy", dial: "39", len: [9, 10], keepZero: true },
  { iso: "ES", name: "Spain", dial: "34", len: [9, 9] },
  { iso: "PT", name: "Portugal", dial: "351", len: [9, 9] },
  { iso: "NL", name: "Netherlands", dial: "31", len: [9, 9] },
  { iso: "BE", name: "Belgium", dial: "32", len: [8, 9] },
  { iso: "CH", name: "Switzerland", dial: "41", len: [9, 9] },
  { iso: "AT", name: "Austria", dial: "43", len: [10, 11] },
  { iso: "SE", name: "Sweden", dial: "46", len: [7, 9] },
  { iso: "NO", name: "Norway", dial: "47", len: [8, 8] },
  { iso: "DK", name: "Denmark", dial: "45", len: [8, 8] },
  { iso: "FI", name: "Finland", dial: "358", len: [8, 10] },
  { iso: "PL", name: "Poland", dial: "48", len: [9, 9] },
  { iso: "GR", name: "Greece", dial: "30", len: [10, 10] },
  { iso: "RU", name: "Russia", dial: "7", len: [10, 10] },
  { iso: "UA", name: "Ukraine", dial: "380", len: [9, 9] },
  { iso: "CN", name: "China", dial: "86", len: [11, 11] },
  { iso: "JP", name: "Japan", dial: "81", len: [9, 10] },
  { iso: "KR", name: "South Korea", dial: "82", len: [9, 10] },
  { iso: "HK", name: "Hong Kong", dial: "852", len: [8, 8] },
  { iso: "TW", name: "Taiwan", dial: "886", len: [9, 9] },
  { iso: "SG", name: "Singapore", dial: "65", len: [8, 8] },
  { iso: "MY", name: "Malaysia", dial: "60", len: [9, 10] },
  { iso: "ID", name: "Indonesia", dial: "62", len: [9, 12] },
  { iso: "TH", name: "Thailand", dial: "66", len: [9, 9] },
  { iso: "VN", name: "Vietnam", dial: "84", len: [9, 10] },
  { iso: "PH", name: "Philippines", dial: "63", len: [10, 10] },
  { iso: "AU", name: "Australia", dial: "61", len: [9, 9], example: "412 345 678" },
  { iso: "NZ", name: "New Zealand", dial: "64", len: [8, 10] },
  { iso: "BR", name: "Brazil", dial: "55", len: [10, 11] },
  { iso: "MX", name: "Mexico", dial: "52", len: [10, 10] },
  { iso: "AR", name: "Argentina", dial: "54", len: [10, 11] },
  { iso: "CO", name: "Colombia", dial: "57", len: [10, 10] },
  { iso: "CL", name: "Chile", dial: "56", len: [9, 9] },
  { iso: "PE", name: "Peru", dial: "51", len: [9, 9] },
];

const DEFAULT_LEN: [number, number] = [6, 12];

export function findCountry(iso: string): Country {
  return COUNTRIES.find((c) => c.iso === iso) ?? COUNTRIES.find((c) => c.iso === "US")!;
}

// Best-guess default from the visitor's browser (locale region or Dhaka time zone).
export function detectCountry(): string {
  try {
    if (Intl.DateTimeFormat().resolvedOptions().timeZone === "Asia/Dhaka") return "BD";
    const region = (navigator.language || "").split("-")[1]?.toUpperCase();
    if (region && COUNTRIES.some((c) => c.iso === region)) return region;
  } catch {
    /* ignore */
  }
  return "US";
}

// Clean what the user typed into national digits (drops spaces/dashes and the trunk 0).
export function nationalDigits(input: string, country: Country): string {
  let d = input.replace(/\D/g, "");
  if (!country.keepZero) d = d.replace(/^0+/, "");
  return d;
}

export function toE164(country: Country, national: string): string {
  return national ? `+${country.dial}${national}` : "";
}

// Validate a stored "+<dial><national>" string against its country's length rules.
export function isValidPhone(full: string): boolean {
  const digits = full.replace(/\D/g, "");
  if (!full.startsWith("+") || digits.length > 15) return false;
  // Longest matching dial code wins (e.g. 880 before 8…).
  const matches = COUNTRIES.filter((c) => digits.startsWith(c.dial)).sort(
    (a, b) => b.dial.length - a.dial.length
  );
  if (matches.length === 0) return false;
  return matches.some((c) => {
    const n = digits.length - c.dial.length;
    const [min, max] = c.len ?? DEFAULT_LEN;
    return n >= min && n <= max;
  });
}
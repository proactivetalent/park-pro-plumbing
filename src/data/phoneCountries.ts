export type PhoneCountry = {
  iso2: string;
  name: string;
  dialCode: string;
  flag: string;
  placeholder: string;
};

export const DEFAULT_PHONE_COUNTRY_ISO = "US";

/** Common countries for NYC-area visitors; US is default. */
export const phoneCountries: PhoneCountry[] = [
  { iso2: "US", name: "United States", dialCode: "+1", flag: "🇺🇸", placeholder: "(555) 000-0000" },
  { iso2: "CA", name: "Canada", dialCode: "+1", flag: "🇨🇦", placeholder: "(555) 000-0000" },
  { iso2: "MX", name: "Mexico", dialCode: "+52", flag: "🇲🇽", placeholder: "55 1234 5678" },
  { iso2: "GB", name: "United Kingdom", dialCode: "+44", flag: "🇬🇧", placeholder: "7700 900123" },
  { iso2: "IN", name: "India", dialCode: "+91", flag: "🇮🇳", placeholder: "98765 43210" },
  { iso2: "CN", name: "China", dialCode: "+86", flag: "🇨🇳", placeholder: "131 0000 0000" },
  { iso2: "PH", name: "Philippines", dialCode: "+63", flag: "🇵🇭", placeholder: "912 345 6789" },
  { iso2: "DO", name: "Dominican Republic", dialCode: "+1", flag: "🇩🇴", placeholder: "(809) 555-0100" },
  { iso2: "PR", name: "Puerto Rico", dialCode: "+1", flag: "🇵🇷", placeholder: "(787) 555-0100" },
  { iso2: "JM", name: "Jamaica", dialCode: "+1", flag: "🇯🇲", placeholder: "(876) 555-0100" },
  { iso2: "BR", name: "Brazil", dialCode: "+55", flag: "🇧🇷", placeholder: "11 91234-5678" },
  { iso2: "FR", name: "France", dialCode: "+33", flag: "🇫🇷", placeholder: "6 12 34 56 78" },
  { iso2: "DE", name: "Germany", dialCode: "+49", flag: "🇩🇪", placeholder: "1512 3456789" },
  { iso2: "IT", name: "Italy", dialCode: "+39", flag: "🇮🇹", placeholder: "312 345 6789" },
  { iso2: "AU", name: "Australia", dialCode: "+61", flag: "🇦🇺", placeholder: "412 345 678" },
];

export function getPhoneCountry(iso2: string): PhoneCountry {
  return phoneCountries.find((c) => c.iso2 === iso2) ?? phoneCountries[0];
}

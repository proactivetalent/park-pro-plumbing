/** Combine local number with selected country dial code (E.164-style display). */
export function formatPhoneWithDialCode(localPhone: string, dialCode: string): string {
  const trimmed = localPhone.trim();
  if (!trimmed) return "";

  const normalized = trimmed.replace(/\s+/g, " ");
  if (normalized.startsWith("+")) return normalized;

  const dialDigits = dialCode.replace(/\D/g, "");
  const allDigits = trimmed.replace(/\D/g, "");

  if (allDigits.startsWith(dialDigits) && allDigits.length >= dialDigits.length + 7) {
    return `+${allDigits}`;
  }

  return `${dialCode} ${normalized}`.trim();
}

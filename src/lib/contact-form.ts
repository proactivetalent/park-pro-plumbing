export type ContactFormFields = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
  privacyAccepted: boolean;
  /** Honeypot — must stay empty for real submissions. */
  _hp?: string;
};

export type ContactFormFieldKey =
  | "firstName"
  | "lastName"
  | "email"
  | "phone"
  | "message"
  | "privacyAccepted";

export type ContactFormFieldErrors = Partial<Record<ContactFormFieldKey, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[\d\s().\-]{7,28}$/;

function trim(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function parseContactFormPayload(
  body: unknown,
): { ok: true; data: ContactFormFields } | { ok: false; fieldErrors: ContactFormFieldErrors } {
  const raw = body && typeof body === "object" ? (body as Record<string, unknown>) : {};

  const firstName = trim(raw.firstName);
  const lastName = trim(raw.lastName);
  const email = trim(raw.email);
  const phone = trim(raw.phone);
  const message = trim(raw.message);
  const _hp = trim(raw._hp);
  const privacyAccepted = raw.privacyAccepted === true || raw.privacyAccepted === "true";

  const fieldErrors: ContactFormFieldErrors = {};

  if (!firstName) fieldErrors.firstName = "First name is required.";
  else if (firstName.length > 80) fieldErrors.firstName = "First name is too long.";

  if (!lastName) fieldErrors.lastName = "Last name is required.";
  else if (lastName.length > 80) fieldErrors.lastName = "Last name is too long.";

  if (!email) fieldErrors.email = "Email is required.";
  else if (!EMAIL_RE.test(email)) fieldErrors.email = "Enter a valid email address.";
  else if (email.length > 254) fieldErrors.email = "Email is too long.";

  if (!phone) fieldErrors.phone = "Phone number is required.";
  else if (!PHONE_RE.test(phone)) fieldErrors.phone = "Enter a valid phone number.";

  if (!message) fieldErrors.message = "Message is required.";
  else if (message.length < 10) fieldErrors.message = "Message must be at least 10 characters.";
  else if (message.length > 5000) fieldErrors.message = "Message is too long (max 5,000 characters).";

  if (!privacyAccepted) {
    fieldErrors.privacyAccepted = "You must agree to the privacy policy to continue.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }

  return {
    ok: true,
    data: {
      firstName,
      lastName,
      email,
      phone,
      message,
      privacyAccepted,
      _hp: _hp || undefined,
    },
  };
}

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

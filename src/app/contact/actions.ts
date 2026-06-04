"use server";

import { redirect } from "next/navigation";
import { DEFAULT_PHONE_COUNTRY_ISO, getPhoneCountry } from "@/data/phoneCountries";
import { parseContactFormPayload } from "@/lib/contact-form";
import { sendContactFormEmail } from "@/lib/mail";
import { formatPhoneWithDialCode } from "@/lib/phone";

export async function submitContactFormAction(formData: FormData) {
  const phoneLocal = String(formData.get("phone") ?? "");
  const countryIso = String(formData.get("phoneCountry") ?? DEFAULT_PHONE_COUNTRY_ISO);
  const dialCode = getPhoneCountry(countryIso).dialCode;

  const parsed = parseContactFormPayload({
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    phone: formatPhoneWithDialCode(phoneLocal, dialCode),
    message: formData.get("message"),
    privacyAccepted: formData.get("privacy") === "on",
    _hp: formData.get("_hp"),
  });

  if (!parsed.ok) {
    redirect("/contact?error=validation");
  }

  if (parsed.data._hp) {
    redirect("/contact?success=1");
  }

  try {
    await sendContactFormEmail(parsed.data);
    redirect("/contact?success=1");
  } catch (error) {
    console.error("[contact] Server action failed:", error);
    redirect("/contact?error=send");
  }
}

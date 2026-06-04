"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { openSansClass } from "@/lib/fonts";
import {
  FormEvent,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { submitContactFormAction } from "@/app/contact/actions";
import { contactPageInfo } from "@/data/contactPage";
import {
  DEFAULT_PHONE_COUNTRY_ISO,
  getPhoneCountry,
  phoneCountries,
} from "@/data/phoneCountries";
import {
  parseContactFormPayload,
  type ContactFormFieldErrors,
  type ContactFormFieldKey,
} from "@/lib/contact-form";
import { formatPhoneWithDialCode } from "@/lib/phone";

const fieldLabelClass = "mb-1.5 block text-[14px] font-medium text-[#374151]";
const inputClass =
  "w-full rounded-[8px] border border-[#d1d5db] bg-white px-3.5 py-2.5 text-[15px] text-[#111827] placeholder:text-[#9ca3af] outline-none transition focus:border-[#2a76c6] focus:ring-2 focus:ring-[#2a76c6]/15";
const inputErrorClass = "border-[#dc2626] focus:border-[#dc2626] focus:ring-[#dc2626]/15";
const fieldErrorClass = "mt-1.5 text-[13px] text-[#dc2626]";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

function GradientCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-[12px] bg-gradient-to-br from-[#F39A06] via-[#c5d4e8] to-[#5b9fd4] p-px shadow-[0_4px_18px_rgba(15,31,86,0.1)] ${className}`}>
      <div className="h-full rounded-[11px] bg-white px-5 py-6 sm:px-6 sm:py-7">{children}</div>
    </div>
  );
}

function IconInfoCard({
  title,
  icon,
  children,
}: {
  title: string;
  icon: string;
  children: ReactNode;
}) {
  return (
    <GradientCard className="min-h-[200px]">
      <div className="flex h-full flex-col items-center justify-center text-center">
        <img src={icon} alt="" className="mb-3 h-12 w-12 object-contain" aria-hidden />
        <p className="text-[12px] font-bold uppercase tracking-[1.2px] text-[#1e4c85]">{title}</p>
        <div className="mt-3 text-[15px] font-bold leading-snug text-[#0f1f56] sm:text-[16px]">
          {children}
        </div>
      </div>
    </GradientCard>
  );
}

function ChevronDownIcon() {
  return (
    <svg className="h-4 w-4 text-[#6b7280]" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function fieldClass(hasError: boolean) {
  return hasError ? `${inputClass} ${inputErrorClass}` : inputClass;
}

const SERVER_SUCCESS_MSG =
  "Thank you! Your message has been sent. We will get back to you shortly.";

type ContactFormFeedbackProps = {
  onSuccess: (message: string) => void;
  onError: (message: string) => void;
};

function ContactFormUrlFeedback({ onSuccess, onError }: ContactFormFeedbackProps) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const success = searchParams.get("success");
    const error = searchParams.get("error");

    if (success === "1") {
      onSuccess(SERVER_SUCCESS_MSG);
      window.history.replaceState(null, "", "/contact");
    } else if (error === "validation") {
      onError("Please correct the highlighted fields.");
      window.history.replaceState(null, "", "/contact");
    } else if (error === "send") {
      onError(
        "We could not send your message right now. Please call us or email us directly, and try again later.",
      );
      window.history.replaceState(null, "", "/contact");
    }
  }, [searchParams, onSuccess, onError]);

  return null;
}

function ContactGetInTouchForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [formError, setFormError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<ContactFormFieldErrors>({});
  const [phoneCountryIso, setPhoneCountryIso] = useState(DEFAULT_PHONE_COUNTRY_ISO);

  const selectedPhoneCountry = getPhoneCountry(phoneCountryIso);

  const handleUrlSuccess = useCallback((message: string) => {
    setStatus("success");
    setSuccessMessage(message);
    setFormError(null);
  }, []);

  const handleUrlError = useCallback((message: string) => {
    setStatus("error");
    setFormError(message);
  }, []);

  const clearFieldError = (key: ContactFormFieldKey) => {
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const onFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();
    void submitContactClient(e);
  };

  const submitContactClient = async (e: FormEvent<HTMLFormElement>) => {
    setFormError(null);
    setSuccessMessage(null);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const phoneLocal = String(formData.get("phone") ?? "");
    const countryIso = String(formData.get("phoneCountry") ?? phoneCountryIso);
    const dialCode = getPhoneCountry(countryIso).dialCode;

    const payload = {
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      email: formData.get("email"),
      phone: formatPhoneWithDialCode(phoneLocal, dialCode),
      message: formData.get("message"),
      privacyAccepted: formData.get("privacy") === "on",
      _hp: formData.get("_hp"),
    };

    const clientParsed = parseContactFormPayload(payload);
    if (!clientParsed.ok) {
      setFieldErrors(clientParsed.fieldErrors);
      setStatus("error");
      setFormError("Please correct the highlighted fields.");
      return;
    }

    setFieldErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(clientParsed.data),
      });

      const result = (await response.json()) as {
        success?: boolean;
        sent?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: ContactFormFieldErrors;
      };

      if (!response.ok) {
        if (result.fieldErrors) setFieldErrors(result.fieldErrors);
        setStatus("error");
        setFormError(result.error ?? "Something went wrong. Please try again.");
        return;
      }

      if (!result.sent || !result.message) {
        setStatus("error");
        setFormError("Your message could not be sent. Please try again or call us directly.");
        return;
      }

      setStatus("success");
      setSuccessMessage(result.message);
      form.reset();
      setPhoneCountryIso(DEFAULT_PHONE_COUNTRY_ISO);
    } catch {
      setStatus("error");
      setFormError(
        "Network error. Check your connection and try again, or call us directly.",
      );
    }
  };

  const isSubmitting = status === "submitting";

  return (
    <section className={`${openSansClass} bg-white py-12 sm:py-16 md:py-20 lg:py-24`}>
      <Suspense fallback={null}>
        <ContactFormUrlFeedback onSuccess={handleUrlSuccess} onError={handleUrlError} />
      </Suspense>
      <div className="mx-auto min-w-0 px-4 sm:px-6 lg:w-[980px] xl:w-[1140px] 2xl:w-[1330px] 3xl:w-[1664px]">
        <h2 className="text-center text-balance text-[1.75rem] font-bold text-[#0f1f56] sm:text-3xl md:text-[2.25rem] lg:text-[2.5rem]">
          Get in Touch
        </h2>

        <div className="mt-10 grid min-w-0 grid-cols-1 items-start gap-10 lg:mt-14 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div className="min-w-0">
            {successMessage && (
              <div
                role="status"
                className="mb-6 rounded-[8px] border border-[#86efac] bg-[#f0fdf4] px-4 py-3 text-[14px] leading-snug text-[#166534] sm:text-[15px]"
              >
                {successMessage}
              </div>
            )}

            {formError && status !== "success" && (
              <div
                role="alert"
                className="mb-6 rounded-[8px] border border-[#fecaca] bg-[#fef2f2] px-4 py-3 text-[14px] leading-snug text-[#991b1b] sm:text-[15px]"
              >
                {formError}
              </div>
            )}

            <form
              ref={formRef}
              action={submitContactFormAction}
              method="post"
              onSubmit={onFormSubmit}
              className="min-w-0 space-y-5"
              noValidate
              aria-busy={isSubmitting}
            >
              {/* Honeypot — do not rename to "website"; browsers autofill that and block real sends */}
              <div
                className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0"
                aria-hidden
              >
                <label htmlFor="contact-hp">Leave blank</label>
                <input
                  id="contact-hp"
                  name="_hp"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  data-1p-ignore
                  data-lpignore="true"
                  data-form-type="other"
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-first-name" className={fieldLabelClass}>
                    First name <span className="text-[#dc2626]">*</span>
                  </label>
                  <input
                    id="contact-first-name"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    placeholder="First name"
                    required
                    disabled={isSubmitting}
                    aria-invalid={Boolean(fieldErrors.firstName)}
                    aria-describedby={fieldErrors.firstName ? "contact-first-name-error" : undefined}
                    className={fieldClass(Boolean(fieldErrors.firstName))}
                    onChange={() => clearFieldError("firstName")}
                  />
                  {fieldErrors.firstName && (
                    <p id="contact-first-name-error" className={fieldErrorClass}>
                      {fieldErrors.firstName}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="contact-last-name" className={fieldLabelClass}>
                    Last name <span className="text-[#dc2626]">*</span>
                  </label>
                  <input
                    id="contact-last-name"
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    placeholder="Last name"
                    required
                    disabled={isSubmitting}
                    aria-invalid={Boolean(fieldErrors.lastName)}
                    aria-describedby={fieldErrors.lastName ? "contact-last-name-error" : undefined}
                    className={fieldClass(Boolean(fieldErrors.lastName))}
                    onChange={() => clearFieldError("lastName")}
                  />
                  {fieldErrors.lastName && (
                    <p id="contact-last-name-error" className={fieldErrorClass}>
                      {fieldErrors.lastName}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-email" className={fieldLabelClass}>
                  Email <span className="text-[#dc2626]">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  required
                  disabled={isSubmitting}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                  className={fieldClass(Boolean(fieldErrors.email))}
                  onChange={() => clearFieldError("email")}
                />
                {fieldErrors.email && (
                  <p id="contact-email-error" className={fieldErrorClass}>
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-phone" className={fieldLabelClass}>
                  Phone number <span className="text-[#dc2626]">*</span>
                </label>
                <div
                  className={`flex overflow-hidden rounded-[8px] border bg-white focus-within:ring-2 ${
                    fieldErrors.phone
                      ? "border-[#dc2626] focus-within:border-[#dc2626] focus-within:ring-[#dc2626]/15"
                      : "border-[#d1d5db] focus-within:border-[#2a76c6] focus-within:ring-[#2a76c6]/15"
                  }`}
                >
                  <div className="relative flex shrink-0 items-center border-r border-[#d1d5db]">
                    <label htmlFor="contact-phone-country" className="sr-only">
                      Country code
                    </label>
                    <select
                      id="contact-phone-country"
                      name="phoneCountry"
                      value={phoneCountryIso}
                      disabled={isSubmitting}
                      onChange={(e) => {
                        setPhoneCountryIso(e.target.value);
                        clearFieldError("phone");
                      }}
                      className="max-w-[7.5rem] cursor-pointer appearance-none bg-transparent py-2.5 pl-3 pr-8 text-[14px] font-medium text-[#374151] outline-none disabled:cursor-not-allowed disabled:opacity-60 sm:max-w-[8.5rem]"
                    >
                      {phoneCountries.map((country) => (
                        <option key={country.iso2} value={country.iso2}>
                          {country.flag} {country.iso2} ({country.dialCode})
                        </option>
                      ))}
                    </select>
                    <span
                      className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
                      aria-hidden
                    >
                      <ChevronDownIcon />
                    </span>
                  </div>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel-national"
                    placeholder={selectedPhoneCountry.placeholder}
                    required
                    disabled={isSubmitting}
                    aria-invalid={Boolean(fieldErrors.phone)}
                    aria-describedby={fieldErrors.phone ? "contact-phone-error" : undefined}
                    className="min-w-0 flex-1 border-0 bg-transparent px-3.5 py-2.5 text-[15px] text-[#111827] placeholder:text-[#9ca3af] outline-none disabled:opacity-60"
                    onChange={() => clearFieldError("phone")}
                  />
                </div>
                {fieldErrors.phone && (
                  <p id="contact-phone-error" className={fieldErrorClass}>
                    {fieldErrors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className={fieldLabelClass}>
                  Message <span className="text-[#dc2626]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Leave us a message..."
                  required
                  disabled={isSubmitting}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
                  className={`${fieldClass(Boolean(fieldErrors.message))} min-h-[140px] resize-y disabled:opacity-60`}
                  onChange={() => clearFieldError("message")}
                />
                {fieldErrors.message && (
                  <p id="contact-message-error" className={fieldErrorClass}>
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              <div>
                <label className="flex cursor-pointer items-start gap-2.5 text-[14px] leading-snug text-[#374151]">
                  <input
                    type="checkbox"
                    name="privacy"
                    required
                    disabled={isSubmitting}
                    aria-invalid={Boolean(fieldErrors.privacyAccepted)}
                    aria-describedby={
                      fieldErrors.privacyAccepted ? "contact-privacy-error" : undefined
                    }
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#d1d5db] text-[#f4b317] focus:ring-[#f4b317] disabled:opacity-60"
                    onChange={() => clearFieldError("privacyAccepted")}
                  />
                  <span>
                    You agree to our{" "}
                    <Link
                      href="/privacy-policy"
                      className="font-semibold text-[#2a76c6] underline underline-offset-2 hover:text-[#1e4c85]"
                    >
                      privacy policy
                    </Link>
                    . <span className="text-[#dc2626]">*</span>
                  </span>
                </label>
                {fieldErrors.privacyAccepted && (
                  <p id="contact-privacy-error" className={fieldErrorClass}>
                    {fieldErrors.privacyAccepted}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-[8px] bg-[#F2910B] px-6 py-3.5 text-[15px] font-bold text-white shadow-[0_6px_12px_rgba(244,179,23,0.35)] transition hover:bg-[#e2a100] active:brightness-95 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? "Sending…" : "Send Message"}
              </button>
            </form>
          </div>

          <div className="min-w-0">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              <IconInfoCard title="OFFICES" icon="/footer/location.png">
                <span className="block">{contactPageInfo.office.line1}</span>
                <span className="block">{contactPageInfo.office.line2}</span>
              </IconInfoCard>

              <IconInfoCard title="EMAIL" icon="/footer/email.png">
                <a
                  href={`mailto:${contactPageInfo.email}`}
                  className="hover:underline hover:underline-offset-2"
                >
                  {contactPageInfo.email}
                </a>
              </IconInfoCard>

              <GradientCard className="min-h-[200px]">
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <h3 className="text-[17px] font-bold text-[#1e4c85] sm:text-[18px]">
                    {contactPageInfo.businessHours.title}
                  </h3>
                  <ul className="mt-4 w-full max-w-[280px] space-y-2 text-left text-[13px] sm:text-[14px]">
                    <li className="grid grid-cols-[1fr_1.2fr] gap-x-3">
                      <span className="font-semibold text-[#f4b317]">Day</span>
                      <span className="font-semibold text-[#f4b317]">Hours</span>
                    </li>
                    {contactPageInfo.businessHours.rows.map((row) => (
                      <li key={row.day} className="grid grid-cols-[1fr_1.2fr] gap-x-3">
                        <span className="font-bold text-[#0f1f56]">{row.day}:</span>
                        <span className="font-bold text-[#0f1f56]">{row.hours}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </GradientCard>

              <IconInfoCard title="EMERGENCY CALLS" icon="/footer/call.png">
                <a
                  href={contactPageInfo.emergencyPhoneHref}
                  className="text-[18px] sm:text-[20px] hover:underline hover:underline-offset-2"
                >
                  {contactPageInfo.emergencyPhone}
                </a>
              </IconInfoCard>
            </div>

            <p className="mt-5 text-[14px] leading-relaxed text-[#0f1f56] sm:mt-6 sm:text-[15px]">
              {contactPageInfo.emergencyNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ContactGetInTouchSection() {
  return (
    <Suspense fallback={null}>
      <ContactGetInTouchForm />
    </Suspense>
  );
}

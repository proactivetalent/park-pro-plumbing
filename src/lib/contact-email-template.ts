import type { ContactFormFields } from "@/lib/contact-form";
import { escapeHtml } from "@/lib/contact-form";

const BRAND = {
  navy: "#0B183D",
  navyDeep: "#0f1f56",
  blue: "#2a76c6",
  blueMuted: "#1e4c85",
  orange: "#F2910B",
  orangeBright: "#f4b317",
  sky: "#eef6fc",
  border: "#e2e8f0",
  text: "#374151",
  textMuted: "#6b7280",
  white: "#ffffff",
  pageBg: "#f0f4f8",
} as const;

function formatSubmittedAt(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
    timeZone: "America/New_York",
  }).format(date);
}

function siteOrigin(): string | null {
  const url = process.env.SITE_URL ?? process.env.NEXT_PUBLIC_SITE_URL;
  if (!url) return null;
  return url.replace(/\/$/, "");
}

function logoBlock(): string {
  const origin = siteOrigin();
  const logoUrl = origin ? `${origin}/logo.png` : null;

  if (logoUrl) {
    return `
      <img
        src="${escapeHtml(logoUrl)}"
        alt="Park Pro Plumbing"
        width="180"
        height="48"
        style="display:block;max-width:180px;height:auto;border:0;"
      />
    `.trim();
  }

  return `
    <p style="margin:0;font-size:22px;font-weight:700;line-height:1.2;color:${BRAND.white};letter-spacing:-0.02em;">
      Park Pro <span style="color:${BRAND.orangeBright};">Plumbing</span>
    </p>
    <p style="margin:6px 0 0;font-size:12px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:rgba(255,255,255,0.75);">
      Brooklyn &amp; NYC
    </p>
  `.trim();
}

function fieldRow(label: string, valueHtml: string): string {
  return `
    <tr>
      <td style="padding:0 0 12px;">
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;background:${BRAND.sky};border-radius:10px;border:1px solid #d6e6f5;">
          <tr>
            <td style="padding:14px 16px;">
              <p style="margin:0 0 4px;font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:${BRAND.blue};">
                ${label}
              </p>
              <p style="margin:0;font-size:15px;font-weight:600;line-height:1.45;color:${BRAND.navyDeep};">
                ${valueHtml}
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  `.trim();
}

export function buildContactEmailContent(data: ContactFormFields) {
  const fullName = `${data.firstName} ${data.lastName}`;
  const subject = `New contact form — ${fullName}`;
  const submittedAt = formatSubmittedAt(new Date());
  const origin = siteOrigin();
  const safeEmail = escapeHtml(data.email);
  const safePhone = escapeHtml(data.phone);
  const safeMessage = escapeHtml(data.message).replace(/\n/g, "<br />");
  const safeName = escapeHtml(fullName);
  const mailtoReply = `mailto:${encodeURIComponent(data.email)}?subject=${encodeURIComponent(`Re: Your Park Pro Plumbing inquiry`)}`;

  const plainLines = [
    "PARK PRO PLUMBING — NEW CONTACT FORM",
    "====================================",
    "",
    `Submitted: ${submittedAt}`,
    "",
    `Name:  ${fullName}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    "",
    "Message:",
    "--------",
    data.message,
    "",
    `Reply: ${data.email}`,
  ];

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background:${BRAND.pageBg};font-family:Arial,Helvetica,sans-serif;-webkit-font-smoothing:antialiased;">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;background:${BRAND.pageBg};">
    <tr>
      <td align="center" style="padding:32px 16px;">
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;max-width:600px;">
          <!-- Header -->
          <tr>
            <td style="padding:0;">
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;background:${BRAND.navy};border-radius:14px 14px 0 0;overflow:hidden;">
                <tr>
                  <td style="padding:28px 28px 24px;">
                    ${logoBlock()}
                  </td>
                </tr>
                <tr>
                  <td style="height:4px;background:linear-gradient(90deg, ${BRAND.orange} 0%, ${BRAND.orangeBright} 50%, ${BRAND.blue} 100%);font-size:0;line-height:0;">&nbsp;</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body card -->
          <tr>
            <td style="padding:0;background:${BRAND.white};border-left:1px solid ${BRAND.border};border-right:1px solid ${BRAND.border};">
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;">
                <tr>
                  <td style="padding:28px 28px 8px;">
                    <table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
                      <tr>
                        <td style="background:${BRAND.orange};border-radius:999px;padding:6px 14px;">
                          <span style="font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:${BRAND.white};">
                            New inquiry
                          </span>
                        </td>
                      </tr>
                    </table>
                    <h1 style="margin:16px 0 8px;font-size:24px;font-weight:700;line-height:1.25;color:${BRAND.navyDeep};">
                      Contact form submission
                    </h1>
                    <p style="margin:0;font-size:15px;line-height:1.55;color:${BRAND.text};">
                      Someone reached out through the website contact form. Details are below.
                    </p>
                    <p style="margin:12px 0 0;font-size:13px;color:${BRAND.textMuted};">
                      ${escapeHtml(submittedAt)}
                    </p>
                  </td>
                </tr>

                <tr>
                  <td style="padding:8px 28px 4px;">
                    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;">
                      ${fieldRow("Full name", safeName)}
                      ${fieldRow("Email", `<a href="mailto:${safeEmail}" style="color:${BRAND.blue};text-decoration:none;">${safeEmail}</a>`)}
                      ${fieldRow("Phone", `<a href="tel:${safePhone.replace(/\s/g, "")}" style="color:${BRAND.blue};text-decoration:none;">${safePhone}</a>`)}
                    </table>
                  </td>
                </tr>

                <tr>
                  <td style="padding:4px 28px 28px;">
                    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;">
                      <tr>
                        <td style="padding:0;">
                          <p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:${BRAND.blue};">
                            Message
                          </p>
                          <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;">
                            <tr>
                              <td style="background:${BRAND.sky};border-radius:10px;border:1px solid #d6e6f5;border-left:4px solid ${BRAND.orange};padding:18px 20px;">
                                <p style="margin:0;font-size:15px;line-height:1.65;color:${BRAND.navyDeep};">
                                  ${safeMessage}
                                </p>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- CTA -->
                <tr>
                  <td style="padding:0 28px 32px;">
                    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;">
                      <tr>
                        <td align="center" style="padding:0;">
                          <a
                            href="${mailtoReply}"
                            style="display:inline-block;background:${BRAND.orange};color:${BRAND.white};font-size:15px;font-weight:700;text-decoration:none;padding:14px 28px;border-radius:8px;box-shadow:0 6px 12px rgba(242,145,11,0.35);"
                          >
                            Reply to ${escapeHtml(data.firstName)}
                          </a>
                        </td>
                      </tr>
                      ${
                        origin
                          ? `
                      <tr>
                        <td align="center" style="padding:16px 0 0;">
                          <a href="${escapeHtml(origin)}/contact" style="font-size:13px;font-weight:600;color:${BRAND.blue};text-decoration:underline;">
                            View contact page
                          </a>
                        </td>
                      </tr>`
                          : ""
                      }
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:0;">
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;background:${BRAND.navyDeep};border-radius:0 0 14px 14px;border:1px solid ${BRAND.navyDeep};border-top:0;">
                <tr>
                  <td align="center" style="padding:22px 28px;">
                    <p style="margin:0;font-size:13px;line-height:1.5;color:rgba(255,255,255,0.85);">
                      <strong style="color:${BRAND.white};">Park Pro Plumbing</strong><br />
                      Professional plumbing across Brooklyn &amp; New York City
                    </p>
                    <p style="margin:12px 0 0;font-size:11px;color:rgba(255,255,255,0.55);">
                      This is an automated notification from your website contact form.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();

  return { subject, text: plainLines.join("\n"), html };
}

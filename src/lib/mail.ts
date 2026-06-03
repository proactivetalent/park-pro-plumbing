import nodemailer from "nodemailer";
import type { ContactFormFields } from "@/lib/contact-form";
import { buildContactEmailContent } from "@/lib/contact-email-template";

type SmtpConfig = {
  host: string;
  port: number;
  user: string;
  password: string;
  recipient: string;
};

function getSmtpConfig(): SmtpConfig {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT);
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASSWORD;
  const recipient = process.env.RECIPIENT_EMAIL;

  if (!host || !process.env.SMTP_PORT || Number.isNaN(port) || !user || !password || !recipient) {
    const missing: string[] = [];
    if (!host) missing.push("SMTP_HOST");
    if (!process.env.SMTP_PORT || Number.isNaN(port)) missing.push("SMTP_PORT");
    if (!user) missing.push("SMTP_USER");
    if (!password) missing.push("SMTP_PASSWORD");
    if (!recipient) missing.push("RECIPIENT_EMAIL");
    throw new Error(`Missing email configuration: ${missing.join(", ")}`);
  }

  return { host, port, user, password, recipient };
}

export async function sendContactFormEmail(data: ContactFormFields): Promise<void> {
  const { host, port, user, password, recipient } = getSmtpConfig();
  const { subject, text, html } = buildContactEmailContent(data);

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass: password },
    ...(port === 587 ? { requireTLS: true } : {}),
  });

  await transporter.verify();

  const info = await transporter.sendMail({
    from: `"Park Pro Plumbing Website" <${user}>`,
    to: recipient,
    replyTo: `"${data.firstName} ${data.lastName}" <${data.email}>`,
    subject,
    text,
    html,
  });

  if (process.env.NODE_ENV === "development") {
    console.info("[contact] Email sent:", { messageId: info.messageId, to: recipient });
  }
}

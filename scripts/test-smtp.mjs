import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import nodemailer from "nodemailer";

function loadEnv() {
  const envPath = resolve(process.cwd(), ".env");
  const content = readFileSync(envPath, "utf8");
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    process.env[key] = value;
  }
}

loadEnv();

const host = process.env.SMTP_HOST;
const port = Number(process.env.SMTP_PORT);
const user = process.env.SMTP_USER;
const pass = process.env.SMTP_PASSWORD;
const to = process.env.RECIPIENT_EMAIL;

console.log("SMTP_HOST:", host);
console.log("SMTP_PORT:", port);
console.log("SMTP_USER:", user);
console.log("RECIPIENT_EMAIL:", to);

const transporter = nodemailer.createTransport({
  host,
  port,
  secure: port === 465,
  auth: { user, pass },
  ...(port === 587 ? { requireTLS: true } : {}),
});

try {
  await transporter.verify();
  console.log("verify: OK");
} catch (err) {
  console.error("verify: FAILED");
  console.error(err);
  process.exit(1);
}

try {
  const info = await transporter.sendMail({
    from: `"SMTP Test" <${user}>`,
    to,
    subject: "Park Pro Plumbing SMTP test",
    text: "If you received this, SMTP is working.",
  });
  console.log("sendMail: OK");
  console.log("messageId:", info.messageId);
  console.log("response:", info.response);
} catch (err) {
  console.error("sendMail: FAILED");
  console.error(err);
  process.exit(1);
}

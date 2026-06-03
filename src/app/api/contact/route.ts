import { NextResponse } from "next/server";
import { parseContactFormPayload } from "@/lib/contact-form";
import { sendContactFormEmail } from "@/lib/mail";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request. Please refresh the page and try again." },
      { status: 400 },
    );
  }

  const parsed = parseContactFormPayload(body);

  if (!parsed.ok) {
    return NextResponse.json(
      {
        error: "Please correct the highlighted fields.",
        fieldErrors: parsed.fieldErrors,
      },
      { status: 400 },
    );
  }

  if (parsed.data._hp) {
    return NextResponse.json({ success: true, skipped: true });
  }

  try {
    await sendContactFormEmail(parsed.data);
    return NextResponse.json({
      success: true,
      sent: true,
      message: "Thank you! Your message has been sent. We will get back to you shortly.",
    });
  } catch (error) {
    console.error("[contact] Failed to send email:", error);
    return NextResponse.json(
      {
        error:
          "We could not send your message right now. Please call us or email us directly, and try again later.",
      },
      { status: 500 },
    );
  }
}

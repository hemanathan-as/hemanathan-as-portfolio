import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  name: string;
  email: string;
  message: string;
  website?: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const ipSubmissions = new Map<string, number[]>();

function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (ipSubmissions.get(ip) ?? []).filter(
    (timestamp) => timestamp > windowStart,
  );

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipSubmissions.set(ip, recent);
    return true;
  }

  recent.push(now);
  ipSubmissions.set(ip, recent);

  if (ipSubmissions.size > 500) {
    for (const [key, timestamps] of ipSubmissions.entries()) {
      if (timestamps.every((ts) => ts <= windowStart)) {
        ipSubmissions.delete(key);
      }
    }
  }

  return false;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function validatePayload(raw: Partial<ContactPayload>): {
  data?: { name: string; email: string; message: string };
  fieldErrors?: FieldErrors;
  isSpam?: boolean;
} {
  if (typeof raw.website === "string" && raw.website.trim().length > 0) {
    return { isSpam: true };
  }

  const name = typeof raw.name === "string" ? raw.name.replace(/[\r\n]+/g, " ").trim() : "";
  const email = typeof raw.email === "string" ? raw.email.replace(/[\r\n]+/g, "").trim() : "";
  const message = typeof raw.message === "string" ? raw.message.trim() : "";

  const fieldErrors: FieldErrors = {};

  if (!name) {
    fieldErrors.name = "Please enter your name.";
  } else if (name.length > 120) {
    fieldErrors.name = "Name must be 120 characters or fewer.";
  }

  if (!email) {
    fieldErrors.email = "Please enter your email address.";
  } else if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    fieldErrors.email = "Enter a valid email address (e.g., name@example.com).";
  }

  if (!message) {
    fieldErrors.message = "Please enter a brief message.";
  } else if (message.length < 10) {
    fieldErrors.message = "Please write at least 10 characters so I know how to help.";
  } else if (message.length > 4000) {
    fieldErrors.message = "Message must be 4,000 characters or fewer.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { fieldErrors };
  }

  return { data: { name, email, message } };
}

async function parseRequestBody(request: NextRequest): Promise<Partial<ContactPayload> | null> {
  const contentType = request.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    try {
      const json = (await request.json()) as unknown;
      if (!json || typeof json !== "object") return null;
      return json as Partial<ContactPayload>;
    } catch {
      return null;
    }
  }

  if (
    contentType.includes("application/x-www-form-urlencoded") ||
    contentType.includes("multipart/form-data")
  ) {
    try {
      const formData = await request.formData();
      return {
        name: formData.get("name")?.toString() ?? "",
        email: formData.get("email")?.toString() ?? "",
        message: formData.get("message")?.toString() ?? "",
        website: formData.get("website")?.toString() ?? "",
      };
    } catch {
      return null;
    }
  }

  return null;
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many messages sent recently. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  const rawBody = await parseRequestBody(request);
  if (!rawBody) {
    return NextResponse.json(
      { error: "Invalid request payload. Send JSON or form data." },
      { status: 400 },
    );
  }

  const validated = validatePayload(rawBody);
  if (validated.isSpam) {
    return NextResponse.json({
      ok: true,
      message: "Thanks for reaching out!",
    });
  }

  if (validated.fieldErrors || !validated.data) {
    return NextResponse.json(
      {
        error: "Please fix the highlighted fields.",
        fieldErrors: validated.fieldErrors,
      },
      { status: 400 },
    );
  }

  const { name, email, message } = validated.data;
  const toEmail = process.env.CONTACT_TO_EMAIL || "hems.cloud.2k01@gmail.com";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";
  const resendApiKey = process.env.RESEND_API_KEY;
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

  if (resendApiKey) {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `Portfolio Inquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        html: [
          `<div style="font-family: system-ui, sans-serif; line-height: 1.6; color: #161513;">`,
          `<h2 style="margin: 0 0 12px;">New Portfolio Inquiry</h2>`,
          `<p><strong>Name:</strong> ${escapeHtml(name)}</p>`,
          `<p><strong>Email:</strong> ${escapeHtml(email)}</p>`,
          `<p><strong>Message:</strong></p>`,
          `<pre style="white-space: pre-wrap; font-family: inherit; background: #f6f1e4; padding: 12px; border: 1px solid #dfd7c6;">${escapeHtml(message)}</pre>`,
          `</div>`,
        ].join(""),
      }),
    });

    if (!resendResponse.ok) {
      const errorText = await resendResponse.text();
      console.error("[contact-api] Resend delivery failed:", errorText);
      return NextResponse.json(
        {
          error:
            "Unable to deliver your message right now. Please email hems.cloud.2k01@gmail.com directly.",
          fallbackEmail: toEmail,
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      delivered: "email",
      message: "Message sent successfully! I'll get back to you soon.",
    });
  }

  if (webhookUrl) {
    const webhookResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        message,
        submittedAt: new Date().toISOString(),
        source: "hemanathan-as-portfolio",
      }),
    });

    if (!webhookResponse.ok) {
      console.error(
        "[contact-api] Webhook delivery failed with status:",
        webhookResponse.status,
      );
      return NextResponse.json(
        {
          error:
            "Unable to deliver your message right now. Please email hems.cloud.2k01@gmail.com directly.",
          fallbackEmail: toEmail,
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      delivered: "webhook",
      message: "Message sent successfully! I'll get back to you soon.",
    });
  }

  if (process.env.NODE_ENV !== "production") {
    console.info("[contact-api] Received inquiry (dev mode):", {
      name,
      email,
      message,
      receivedAt: new Date().toISOString(),
    });
    return NextResponse.json({
      ok: true,
      delivered: "dev-console",
      message:
        "Message received in local dev mode (add RESEND_API_KEY in .env.local to send real emails).",
    });
  }

  return NextResponse.json(
    {
      error:
        "Email delivery is not configured on the server yet. Please email hems.cloud.2k01@gmail.com directly.",
      fallbackEmail: toEmail,
    },
    { status: 503 },
  );
}

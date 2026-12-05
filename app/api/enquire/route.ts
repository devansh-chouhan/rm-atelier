import { NextResponse } from "next/server";
import { STUDIO_INFO } from "@/data/studio";

export interface EnquiryPayload {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  enquiryType: string;
  projectType: string;
  budget?: string;
  timeline: string;
  message: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validatePayload(data: Partial<EnquiryPayload>): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }
  if (!data.email || !EMAIL_RE.test(data.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!data.phone || data.phone.trim().length < 6) {
    errors.phone = "Please provide a contact telephone number.";
  }
  if (!data.location || data.location.trim().length < 2) {
    errors.location = "Please share your project city or region.";
  }
  if (!data.enquiryType) {
    errors.enquiryType = "Please select an enquiry type.";
  }
  if (!data.projectType || data.projectType.trim().length < 2) {
    errors.projectType = "Please indicate the project type.";
  }
  if (!data.timeline) {
    errors.timeline = "Please select an indicative timeline.";
  }
  if (!data.message || data.message.trim().length < 15) {
    errors.message =
      "Please share a few sentences about your space or commission (at least 15 characters).";
  }

  return errors;
}

export async function POST(request: Request) {
  let body: Partial<EnquiryPayload>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const fieldErrors = validatePayload(body);
  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please review the highlighted fields below.",
        fieldErrors,
      },
      { status: 422 }
    );
  }

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
  const resendApiKey = process.env.RESEND_API_KEY;
  const studioRecipient =
    process.env.ENQUIRY_TO_EMAIL || STUDIO_INFO.contact.email;

  // Forward to Resend if configured
  if (resendApiKey) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `${STUDIO_INFO.name} Website <onboarding@resend.dev>`,
          to: [studioRecipient],
          reply_to: body.email,
          subject: `[Enquiry: ${body.enquiryType}] ${body.fullName} — ${body.location}`,
          text: [
            `Name: ${body.fullName}`,
            `Email: ${body.email}`,
            `Phone: ${body.phone}`,
            `Location: ${body.location}`,
            `Enquiry Type: ${body.enquiryType}`,
            `Project Type: ${body.projectType}`,
            `Approximate Budget: ${body.budget || "Not specified"}`,
            `Timeline: ${body.timeline}`,
            "",
            body.message,
          ].join("\n"),
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Our email relay returned an error. Please reach the studio directly by email.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message:
          "Thank you. Your architectural enquiry has been delivered to our Clerkenwell studio. We respond within two working days.",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to reach the email delivery service. Please email the studio directly.",
        },
        { status: 502 }
      );
    }
  }

  // Forward to generic CMS / CRM webhook if configured
  if (webhookUrl) {
    try {
      const hookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!hookRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Enquiry endpoint could not record your message. Please contact us directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message:
          "Thank you. Your architectural enquiry has been received by our studio team.",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to connect to the enquiry webhook. Please contact the studio directly.",
        },
        { status: 502 }
      );
    }
  }

  // Honest unconfigured state: never pretend an email was sent when no backend provider is configured
  return NextResponse.json(
    {
      ok: false,
      unconfigured: true,
      error:
        "Automated email dispatch is not connected in this environment (configure RESEND_API_KEY or ENQUIRY_WEBHOOK_URL to enable direct submission). Your message has been validated and prepared for direct email below.",
    },
    { status: 503 }
  );
}

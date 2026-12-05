"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, AlertCircle, Mail } from "lucide-react";
import { STUDIO_INFO } from "@/data/studio";
import { cn } from "@/lib/utils";

const ENQUIRY_TYPES = [
  "Interior Architecture & Design",
  "Design & Build",
  "Bespoke Furniture",
  "Collaboration",
  "General Enquiry",
] as const;

const PROJECT_TYPES = [
  "Private Residence / Townhouse",
  "Apartment / Loft",
  "Hospitality / Boutique Sanctuary",
  "Commercial / Gallery / Workspace",
  "Bespoke Furniture Commission",
  "Other",
] as const;

const TIMELINES = [
  "Immediate (Within 1–2 Months)",
  "Upcoming (3–6 Months)",
  "Planning Ahead (6–12 Months)",
  "Exploratory",
] as const;

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  enquiryType: string;
  projectType: string;
  budget: string;
  timeline: string;
  message: string;
}

interface EnquiryFormProps {
  defaultEnquiryType?: string;
  defaultProjectNote?: string;
}

export function EnquiryForm({
  defaultEnquiryType,
  defaultProjectNote,
}: EnquiryFormProps) {
  const matchedType = ENQUIRY_TYPES.find(
    (t) => t.toLowerCase() === defaultEnquiryType?.toLowerCase()
  );

  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    enquiryType: matchedType ?? "Interior Architecture & Design",
    projectType: "Private Residence / Townhouse",
    budget: "",
    timeline: "Upcoming (3–6 Months)",
    message: defaultProjectNote
      ? `Regarding: ${defaultProjectNote}\n\n`
      : "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [unconfiguredMailto, setUnconfiguredMailto] = useState<string | null>(
    null
  );
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (form.phone.trim().length < 6) {
      errors.phone = "Please provide a contact telephone number.";
    }
    if (form.location.trim().length < 2) {
      errors.location = "Please indicate your city or site location.";
    }
    if (form.message.trim().length < 15) {
      errors.message =
        "Please share a brief overview of your space or idea (at least 15 characters).";
    }
    return errors;
  };

  const buildMailtoHref = () => {
    const subject = `[${form.enquiryType}] ${form.fullName} — ${form.location}`;
    const body = [
      `Full Name: ${form.fullName}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Location: ${form.location}`,
      `Enquiry Type: ${form.enquiryType}`,
      `Project Type: ${form.projectType}`,
      `Approximate Budget: ${form.budget || "Not specified"}`,
      `Timeline: ${form.timeline}`,
      "",
      form.message,
    ].join("\n");

    return `mailto:${STUDIO_INFO.contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);
    setUnconfiguredMailto(null);
    setSuccessMessage(null);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/enquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (response.ok && data.ok) {
        setSuccessMessage(
          data.message ||
            "Thank you. Your architectural enquiry has been delivered."
        );
        setFieldErrors({});
        return;
      }

      if (data.fieldErrors) {
        setFieldErrors(data.fieldErrors);
      }

      if (data.unconfigured) {
        setUnconfiguredMailto(buildMailtoHref());
      }

      setServerError(
        data.error ||
          "We could not submit your enquiry right now. Please try emailing the studio directly."
      );
    } catch {
      setServerError(
        "A network error occurred while submitting your enquiry. Please try again or email the studio directly."
      );
      setUnconfiguredMailto(buildMailtoHref());
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    "w-full border-b border-[#D7D0C5] bg-transparent py-3 text-sm text-[#252521] placeholder:text-[#A6A198] focus:border-[#252521] focus:outline-none transition-colors";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-10">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        {/* Full Name */}
        <div className="space-y-1.5">
          <label
            htmlFor="fullName"
            className="block font-technical text-[11px] uppercase tracking-[0.2em] text-[#51463C]"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Clara Lindholm"
            value={form.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            aria-invalid={Boolean(fieldErrors.fullName)}
            className={cn(
              inputBase,
              fieldErrors.fullName && "border-red-800"
            )}
          />
          {fieldErrors.fullName && (
            <p role="alert" className="text-xs text-red-800">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="block font-technical text-[11px] uppercase tracking-[0.2em] text-[#51463C]"
          >
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="clara@domain.com"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            className={cn(inputBase, fieldErrors.email && "border-red-800")}
          />
          {fieldErrors.email && (
            <p role="alert" className="text-xs text-red-800">
              {fieldErrors.email}
            </p>
          )}
        </div>

        {/* Phone */}
        <div className="space-y-1.5">
          <label
            htmlFor="phone"
            className="block font-technical text-[11px] uppercase tracking-[0.2em] text-[#51463C]"
          >
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+44 20 7946 0000"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            aria-invalid={Boolean(fieldErrors.phone)}
            className={cn(inputBase, fieldErrors.phone && "border-red-800")}
          />
          {fieldErrors.phone && (
            <p role="alert" className="text-xs text-red-800">
              {fieldErrors.phone}
            </p>
          )}
        </div>

        {/* Location */}
        <div className="space-y-1.5">
          <label
            htmlFor="location"
            className="block font-technical text-[11px] uppercase tracking-[0.2em] text-[#51463C]"
          >
            Location *
          </label>
          <input
            id="location"
            name="location"
            type="text"
            required
            placeholder="London, United Kingdom"
            value={form.location}
            onChange={(e) => updateField("location", e.target.value)}
            aria-invalid={Boolean(fieldErrors.location)}
            className={cn(
              inputBase,
              fieldErrors.location && "border-red-800"
            )}
          />
          {fieldErrors.location && (
            <p role="alert" className="text-xs text-red-800">
              {fieldErrors.location}
            </p>
          )}
        </div>

        {/* Type of Enquiry */}
        <div className="space-y-1.5">
          <label
            htmlFor="enquiryType"
            className="block font-technical text-[11px] uppercase tracking-[0.2em] text-[#51463C]"
          >
            Type of Enquiry *
          </label>
          <select
            id="enquiryType"
            name="enquiryType"
            value={form.enquiryType}
            onChange={(e) => updateField("enquiryType", e.target.value)}
            className={inputBase}
          >
            {ENQUIRY_TYPES.map((type) => (
              <option key={type} value={type} className="bg-[#F3F0E9]">
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Project Type */}
        <div className="space-y-1.5">
          <label
            htmlFor="projectType"
            className="block font-technical text-[11px] uppercase tracking-[0.2em] text-[#51463C]"
          >
            Project Type *
          </label>
          <select
            id="projectType"
            name="projectType"
            value={form.projectType}
            onChange={(e) => updateField("projectType", e.target.value)}
            className={inputBase}
          >
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type} className="bg-[#F3F0E9]">
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Approximate Budget (Optional) */}
        <div className="space-y-1.5">
          <label
            htmlFor="budget"
            className="block font-technical text-[11px] uppercase tracking-[0.2em] text-[#51463C]"
          >
            Approximate Budget <span className="text-[#A6A198]">(Optional)</span>
          </label>
          <input
            id="budget"
            name="budget"
            type="text"
            placeholder="e.g. £250k – £500k"
            value={form.budget}
            onChange={(e) => updateField("budget", e.target.value)}
            className={inputBase}
          />
        </div>

        {/* Project Timeline */}
        <div className="space-y-1.5">
          <label
            htmlFor="timeline"
            className="block font-technical text-[11px] uppercase tracking-[0.2em] text-[#51463C]"
          >
            Project Timeline *
          </label>
          <select
            id="timeline"
            name="timeline"
            value={form.timeline}
            onChange={(e) => updateField("timeline", e.target.value)}
            className={inputBase}
          >
            {TIMELINES.map((item) => (
              <option key={item} value={item} className="bg-[#F3F0E9]">
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Message */}
      <div className="space-y-1.5">
        <label
          htmlFor="message"
          className="block font-technical text-[11px] uppercase tracking-[0.2em] text-[#51463C]"
        >
          Message &amp; Architectural Brief *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Tell us about your building, architectural ambitions, site location, or bespoke furniture requirements..."
          value={form.message}
          onChange={(e) => updateField("message", e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          className={cn(
            inputBase,
            "resize-y",
            fieldErrors.message && "border-red-800"
          )}
        />
        {fieldErrors.message && (
          <p role="alert" className="text-xs text-red-800">
            {fieldErrors.message}
          </p>
        )}
      </div>

      {/* Status Messages */}
      {successMessage && (
        <div
          role="status"
          className="flex items-start gap-3 border border-[#51463C]/40 bg-[#EBE6DC] p-5 text-sm text-[#252521]"
        >
          <CheckCircle2
            className="mt-0.5 h-4 w-4 shrink-0 text-[#51463C]"
            aria-hidden="true"
          />
          <p>{successMessage}</p>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="space-y-4 border border-[#51463C]/50 bg-[#EBE6DC] p-5 text-sm text-[#252521]"
        >
          <div className="flex items-start gap-3">
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-[#51463C]"
              aria-hidden="true"
            />
            <p className="leading-relaxed">{serverError}</p>
          </div>

          {unconfiguredMailto && (
            <a
              href={unconfiguredMailto}
              className="inline-flex items-center gap-3 bg-[#252521] px-6 py-3.5 text-xs uppercase tracking-[0.2em] text-[#F3F0E9] transition-colors hover:bg-[#51463C]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Send via Email Client ({STUDIO_INFO.contact.email})</span>
            </a>
          )}
        </div>
      )}

      <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex items-center gap-3 bg-[#252521] px-8 py-4 text-xs uppercase tracking-[0.2em] font-medium text-[#F3F0E9] transition-colors duration-300 hover:bg-[#51463C] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span>{submitting ? "Sending Enquiry..." : "Submit Enquiry"}</span>
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>

        <p className="font-technical text-[10px] uppercase tracking-[0.18em] text-[#A6A198]">
          All enquiries reviewed personally by {STUDIO_INFO.designer.name}
        </p>
      </div>
    </form>
  );
}

"use client";

import { useRef, useState } from "react";
import { AlertCircle, Check, Copy, Info, RotateCcw } from "lucide-react";
import { SITE_CONFIG } from "@/config/constants";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import type { EnquiryFieldName } from "@/types/site";

type FormValues = Record<EnquiryFieldName, string>;
type FormErrors = Partial<Record<EnquiryFieldName, string>>;
type FormStatus =
  | "idle"
  | "submitting"
  | "validated_unconfigured"
  | "submitted_endpoint"
  | "error_endpoint";

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  phone: "",
  eventType: "",
  eventDate: "",
  guestCount: "",
  location: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  const digitsOnly = values.phone.replace(/\D/g, "");
  if (!values.phone.trim()) {
    errors.phone = "Please enter your phone number.";
  } else if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.phone = "Please enter a valid phone number (7 to 15 digits).";
  }

  if (!values.eventType.trim()) {
    errors.eventType = "Please select an event type.";
  }

  if (values.eventDate.trim()) {
    const parsedDate = Date.parse(values.eventDate);
    if (Number.isNaN(parsedDate)) {
      errors.eventDate = "Please enter a valid date.";
    }
  }

  if (values.guestCount.trim()) {
    const count = Number(values.guestCount);
    if (!Number.isInteger(count) || count < 1 || count > 50000) {
      errors.guestCount = "Please enter a whole number between 1 and 50,000.";
    }
  }

  if (values.message.trim().length < 12) {
    errors.message =
      "Please share a few details about your event (at least 12 characters).";
  }

  return errors;
}

function formatSummary(values: FormValues): string {
  const lines = [
    `${SITE_CONFIG.brand.name} — Event Enquiry`,
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Event Type: ${values.eventType.trim()}`,
    `Event Date: ${values.eventDate.trim() || "Not specified"}`,
    `Guest Count: ${values.guestCount.trim() || "Not specified"}`,
    `Location: ${values.location.trim() || "Not specified"}`,
    `Message: ${values.message.trim()}`,
  ];
  return lines.join("\n");
}

const INPUT_BASE_CLASS =
  "w-full border bg-[var(--vauro-bg)] px-4 font-sans text-[15px] text-[var(--vauro-text-primary)] placeholder:text-[var(--vauro-text-muted)] transition-colors duration-200 focus:border-[var(--vauro-accent-soft)] focus:outline-none";

export function EnquiryForm() {
  const { form } = SITE_CONFIG.contact;
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  const handleFieldChange = (field: EnquiryFieldName, value: string) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);

    if (hasAttemptedSubmit) {
      const nextErrors = validateForm(nextValues);
      setErrors(nextErrors);
    }

    if (status === "validated_unconfigured" || status === "error_endpoint") {
      setStatus("idle");
      setCopied(false);
      setServerError(null);
    }
  };

  const focusFirstInvalidField = (validationErrors: FormErrors) => {
    const fieldOrder: EnquiryFieldName[] = [
      "name",
      "email",
      "phone",
      "eventType",
      "eventDate",
      "guestCount",
      "location",
      "message",
    ];
    const firstKey = fieldOrder.find((key) => validationErrors[key]);
    if (!firstKey || !formRef.current) return;
    const element = formRef.current.querySelector<HTMLElement>(
      `[name="${firstKey}"]`
    );
    element?.focus();
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setHasAttemptedSubmit(true);
    setServerError(null);
    setCopied(false);

    const validationErrors = validateForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      focusFirstInvalidField(validationErrors);
      return;
    }

    const endpointUrl = form.submission.endpointUrl?.trim();
    const isEndpointConfigured =
      form.submission.mode === "endpoint" && Boolean(endpointUrl);

    if (!isEndpointConfigured) {
      // Honest handling: do NOT show a fake "sent" message when no endpoint exists.
      setStatus("validated_unconfigured");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch(endpointUrl!, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          brand: SITE_CONFIG.brand.name,
          ...values,
        }),
      });

      if (!response.ok) {
        throw new Error(
          `The server responded with status ${response.status}. Please try again.`
        );
      }

      setStatus("submitted_endpoint");
      setValues(INITIAL_VALUES);
      setHasAttemptedSubmit(false);
      setErrors({});
    } catch (error) {
      setStatus("error_endpoint");
      setServerError(
        error instanceof Error
          ? error.message
          : "Unable to deliver your enquiry right now. Please try again."
      );
    }
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formatSummary(values));
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setHasAttemptedSubmit(false);
    setStatus("idle");
    setServerError(null);
    setCopied(false);
  };

  const isEndpointMode =
    form.submission.mode === "endpoint" && Boolean(form.submission.endpointUrl);

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-label="Event enquiry form"
      className="space-y-6 border border-[var(--vauro-border)] bg-[var(--vauro-surface)] p-6 sm:p-8 lg:p-10"
      style={{ borderRadius: "var(--vauro-radius-image)" }}
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Name */}
        <div className="space-y-2">
          <label
            htmlFor="enquiry-name"
            className="block font-sans text-[12px] font-medium uppercase tracking-[0.1em] text-[var(--vauro-text-secondary)]"
          >
            {form.fieldLabels.name}{" "}
            <span className="text-[var(--vauro-accent)]" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => handleFieldChange("name", e.target.value)}
            placeholder={form.fieldPlaceholders.name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "enquiry-name-error" : undefined}
            className={cn(
              INPUT_BASE_CLASS,
              "h-12",
              errors.name
                ? "border-[#D47A6A]"
                : "border-[var(--vauro-border)] hover:border-[var(--vauro-border-strong)]"
            )}
            style={{ borderRadius: "var(--vauro-radius-control)" }}
          />
          {errors.name ? (
            <p
              id="enquiry-name-error"
              role="alert"
              className="font-sans text-[12.5px] text-[#E69A8D]"
            >
              {errors.name}
            </p>
          ) : null}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label
            htmlFor="enquiry-email"
            className="block font-sans text-[12px] font-medium uppercase tracking-[0.1em] text-[var(--vauro-text-secondary)]"
          >
            {form.fieldLabels.email}{" "}
            <span className="text-[var(--vauro-accent)]" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => handleFieldChange("email", e.target.value)}
            placeholder={form.fieldPlaceholders.email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "enquiry-email-error" : undefined}
            className={cn(
              INPUT_BASE_CLASS,
              "h-12",
              errors.email
                ? "border-[#D47A6A]"
                : "border-[var(--vauro-border)] hover:border-[var(--vauro-border-strong)]"
            )}
            style={{ borderRadius: "var(--vauro-radius-control)" }}
          />
          {errors.email ? (
            <p
              id="enquiry-email-error"
              role="alert"
              className="font-sans text-[12.5px] text-[#E69A8D]"
            >
              {errors.email}
            </p>
          ) : null}
        </div>

        {/* Phone */}
        <div className="space-y-2">
          <label
            htmlFor="enquiry-phone"
            className="block font-sans text-[12px] font-medium uppercase tracking-[0.1em] text-[var(--vauro-text-secondary)]"
          >
            {form.fieldLabels.phone}{" "}
            <span className="text-[var(--vauro-accent)]" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={values.phone}
            onChange={(e) => handleFieldChange("phone", e.target.value)}
            placeholder={form.fieldPlaceholders.phone}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "enquiry-phone-error" : undefined}
            className={cn(
              INPUT_BASE_CLASS,
              "h-12",
              errors.phone
                ? "border-[#D47A6A]"
                : "border-[var(--vauro-border)] hover:border-[var(--vauro-border-strong)]"
            )}
            style={{ borderRadius: "var(--vauro-radius-control)" }}
          />
          {errors.phone ? (
            <p
              id="enquiry-phone-error"
              role="alert"
              className="font-sans text-[12.5px] text-[#E69A8D]"
            >
              {errors.phone}
            </p>
          ) : null}
        </div>

        {/* Event Type */}
        <div className="space-y-2">
          <label
            htmlFor="enquiry-event-type"
            className="block font-sans text-[12px] font-medium uppercase tracking-[0.1em] text-[var(--vauro-text-secondary)]"
          >
            {form.fieldLabels.eventType}{" "}
            <span className="text-[var(--vauro-accent)]" aria-hidden="true">
              *
            </span>
          </label>
          <select
            id="enquiry-event-type"
            name="eventType"
            required
            value={values.eventType}
            onChange={(e) => handleFieldChange("eventType", e.target.value)}
            aria-invalid={Boolean(errors.eventType)}
            aria-describedby={
              errors.eventType ? "enquiry-event-type-error" : undefined
            }
            className={cn(
              INPUT_BASE_CLASS,
              "h-12 cursor-pointer",
              !values.eventType && "text-[var(--vauro-text-muted)]",
              errors.eventType
                ? "border-[#D47A6A]"
                : "border-[var(--vauro-border)] hover:border-[var(--vauro-border-strong)]"
            )}
            style={{ borderRadius: "var(--vauro-radius-control)" }}
          >
            <option value="">{form.fieldPlaceholders.eventType}</option>
            {form.eventTypes.map((type) => (
              <option key={type} value={type} className="bg-[#15120F] text-[#F7F1E8]">
                {type}
              </option>
            ))}
          </select>
          {errors.eventType ? (
            <p
              id="enquiry-event-type-error"
              role="alert"
              className="font-sans text-[12.5px] text-[#E69A8D]"
            >
              {errors.eventType}
            </p>
          ) : null}
        </div>

        {/* Event Date */}
        <div className="space-y-2">
          <label
            htmlFor="enquiry-event-date"
            className="block font-sans text-[12px] font-medium uppercase tracking-[0.1em] text-[var(--vauro-text-secondary)]"
          >
            {form.fieldLabels.eventDate}
          </label>
          <input
            id="enquiry-event-date"
            name="eventDate"
            type="date"
            value={values.eventDate}
            onChange={(e) => handleFieldChange("eventDate", e.target.value)}
            aria-invalid={Boolean(errors.eventDate)}
            aria-describedby={
              errors.eventDate ? "enquiry-event-date-error" : undefined
            }
            className={cn(
              INPUT_BASE_CLASS,
              "h-12 [color-scheme:dark]",
              errors.eventDate
                ? "border-[#D47A6A]"
                : "border-[var(--vauro-border)] hover:border-[var(--vauro-border-strong)]"
            )}
            style={{ borderRadius: "var(--vauro-radius-control)" }}
          />
          {errors.eventDate ? (
            <p
              id="enquiry-event-date-error"
              role="alert"
              className="font-sans text-[12.5px] text-[#E69A8D]"
            >
              {errors.eventDate}
            </p>
          ) : null}
        </div>

        {/* Guest Count */}
        <div className="space-y-2">
          <label
            htmlFor="enquiry-guest-count"
            className="block font-sans text-[12px] font-medium uppercase tracking-[0.1em] text-[var(--vauro-text-secondary)]"
          >
            {form.fieldLabels.guestCount}
          </label>
          <input
            id="enquiry-guest-count"
            name="guestCount"
            type="number"
            inputMode="numeric"
            min={1}
            max={50000}
            value={values.guestCount}
            onChange={(e) => handleFieldChange("guestCount", e.target.value)}
            placeholder={form.fieldPlaceholders.guestCount}
            aria-invalid={Boolean(errors.guestCount)}
            aria-describedby={
              errors.guestCount ? "enquiry-guest-count-error" : undefined
            }
            className={cn(
              INPUT_BASE_CLASS,
              "h-12",
              errors.guestCount
                ? "border-[#D47A6A]"
                : "border-[var(--vauro-border)] hover:border-[var(--vauro-border-strong)]"
            )}
            style={{ borderRadius: "var(--vauro-radius-control)" }}
          />
          {errors.guestCount ? (
            <p
              id="enquiry-guest-count-error"
              role="alert"
              className="font-sans text-[12.5px] text-[#E69A8D]"
            >
              {errors.guestCount}
            </p>
          ) : null}
        </div>
      </div>

      {/* Location */}
      <div className="space-y-2">
        <label
          htmlFor="enquiry-location"
          className="block font-sans text-[12px] font-medium uppercase tracking-[0.1em] text-[var(--vauro-text-secondary)]"
        >
          {form.fieldLabels.location}
        </label>
        <input
          id="enquiry-location"
          name="location"
          type="text"
          value={values.location}
          onChange={(e) => handleFieldChange("location", e.target.value)}
          placeholder={form.fieldPlaceholders.location}
          className={cn(
            INPUT_BASE_CLASS,
            "h-12 border-[var(--vauro-border)] hover:border-[var(--vauro-border-strong)]"
          )}
          style={{ borderRadius: "var(--vauro-radius-control)" }}
        />
      </div>

      {/* Message */}
      <div className="space-y-2">
        <label
          htmlFor="enquiry-message"
          className="block font-sans text-[12px] font-medium uppercase tracking-[0.1em] text-[var(--vauro-text-secondary)]"
        >
          {form.fieldLabels.message}{" "}
          <span className="text-[var(--vauro-accent)]" aria-hidden="true">
            *
          </span>
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={4}
          required
          value={values.message}
          onChange={(e) => handleFieldChange("message", e.target.value)}
          placeholder={form.fieldPlaceholders.message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "enquiry-message-error" : undefined}
          className={cn(
            INPUT_BASE_CLASS,
            "min-h-[128px] py-3.5 leading-relaxed resize-y",
            errors.message
              ? "border-[#D47A6A]"
              : "border-[var(--vauro-border)] hover:border-[var(--vauro-border-strong)]"
          )}
          style={{ borderRadius: "var(--vauro-radius-control)" }}
        />
        {errors.message ? (
          <p
            id="enquiry-message-error"
            role="alert"
            className="font-sans text-[12.5px] text-[#E69A8D]"
          >
            {errors.message}
          </p>
        ) : null}
      </div>

      {/* Honest Submission State Feedback */}
      {status === "validated_unconfigured" ? (
        <div
          role="status"
          aria-live="polite"
          className="space-y-4 border border-[var(--vauro-border-strong)] bg-[var(--vauro-surface-raised)] p-5"
          style={{ borderRadius: "var(--vauro-radius-control)" }}
        >
          <div className="flex items-start gap-3">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--vauro-accent-soft)]"
              aria-hidden="true"
            />
            <div className="space-y-1.5">
              <p className="font-sans text-[14px] font-medium text-[var(--vauro-text-primary)]">
                {form.submission.unconfiguredHeading}
              </p>
              <p className="font-sans text-[13.5px] leading-[1.65] text-[var(--vauro-text-secondary)]">
                {form.submission.unconfiguredMessage}
              </p>
            </div>
          </div>

          <pre className="overflow-x-auto border border-[var(--vauro-border)] bg-[var(--vauro-bg)] p-3.5 font-sans text-[12.5px] leading-relaxed whitespace-pre-wrap text-[var(--vauro-text-secondary)]">
            {formatSummary(values)}
          </pre>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={handleCopySummary}
            >
              {copied ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>
                {copied
                  ? form.submission.copiedSummaryLabel
                  : form.submission.copySummaryLabel}
              </span>
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleReset}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear Form</span>
            </Button>
          </div>
        </div>
      ) : null}

      {status === "submitted_endpoint" ? (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-3 border border-[var(--vauro-accent)] bg-[var(--vauro-surface-raised)] p-5"
          style={{ borderRadius: "var(--vauro-radius-control)" }}
        >
          <Check
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--vauro-accent-soft)]"
            aria-hidden="true"
          />
          <p className="font-sans text-[14px] leading-relaxed text-[var(--vauro-text-primary)]">
            Your enquiry has been delivered. Our team will respond shortly.
          </p>
        </div>
      ) : null}

      {status === "error_endpoint" && serverError ? (
        <div
          role="alert"
          className="flex items-start gap-3 border border-[#D47A6A] bg-[rgba(212,122,106,0.08)] p-4"
          style={{ borderRadius: "var(--vauro-radius-control)" }}
        >
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0 text-[#E69A8D]"
            aria-hidden="true"
          />
          <p className="font-sans text-[13.5px] leading-relaxed text-[#F2BEB4]">
            {serverError}
          </p>
        </div>
      ) : null}

      {/* Submit Action */}
      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={status === "submitting"}
          className="w-full sm:w-auto"
        >
          {status === "submitting"
            ? form.submittingLabel
            : isEndpointMode
              ? "Send Enquiry"
              : form.submitLabel}
        </Button>

        <p className="font-sans text-[12px] text-[var(--vauro-text-muted)]">
          Fields marked with{" "}
          <span className="text-[var(--vauro-accent)]">*</span> are required.
        </p>
      </div>
    </form>
  );
}

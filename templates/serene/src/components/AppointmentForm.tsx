"use client";

import { useEffect, useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, AlertCircle } from "lucide-react";
import { trackConversionEvent } from "@/lib/analytics";
import { useHcaptcha } from "@/lib/useHcaptcha";
import { FIELD_LIMITS, PREFERRED_TIMES } from "@/lib/appointmentRequest.mjs";

interface FormErrors {
  name?: string;
  phone?: string;
}

/**
 * Asks only for what the clinic needs to call back. Don't add a reason for the visit, a notes box or
 * file uploads: they invite health details, and this form isn't meant to receive any.
 */
export function AppointmentForm({ uiLocation = "appointment_page" }: { uiLocation?: string }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const securityCheck = useHcaptcha();
  // Until the page is ready, the browser would submit the form itself and put the visitor's
  // details in the address. The button stays off until then.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }
    const cleanPhone = phone.replace(/[^\d+]/g, "");
    if (!cleanPhone || cleanPhone.length < 10) {
      nextErrors.phone = "Please enter a valid 10-digit phone number.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot) return;

    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const captchaToken = await securityCheck.getToken();
      const response = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          preferredDate,
          preferredTime,
          "h-captcha-response": captchaToken,
        }),
      });
      if (!response.ok) {
        const data: { error?: unknown } | null = await response.json().catch(() => null);
        throw new Error(typeof data?.error === "string" ? data.error : "");
      }
      // Count the conversion only once the clinic has actually received the request.
      trackConversionEvent("appointment_form_submit", {
        ui_location: uiLocation,
      });
      router.push("/thank-you");
    } catch (error) {
      setSubmitError(
        (error instanceof Error && error.message) ||
          "We couldn't send your request. Please try again or call the clinic."
      );
      setIsSubmitting(false);
    }
  };

  const todayIso = new Date().toISOString().split("T")[0];

  return (
    <form
      onSubmit={handleSubmit}
      method="post"
      noValidate
      aria-describedby="phi-notice"
      aria-label="Request a Dental Appointment"
      className="rounded-3xl bg-surface-white p-7 sm:p-10 border border-surface-sand/80 shadow-sm space-y-6"
    >
      <div className="border-b border-surface-sand/70 pb-4">
        <h2 className="font-heading text-2xl font-semibold text-primary">
          Request an Appointment
        </h2>
        <p className="mt-1 text-sm text-charcoal-muted">
          We&apos;ll contact you promptly to finalize your date and time.
        </p>
      </div>

      {/* Honeypot field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="clinic_website_url">Leave this field blank</label>
        <input
          id="clinic_website_url"
          name="clinic_website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div id="phi-notice" className="rounded-2xl border border-surface-sand bg-surface-soft p-4 text-sm leading-relaxed text-charcoal">
        <p className="font-semibold">Please do not submit any Protected Health Information (PHI).</p>
        <p className="mt-1">
          Leave out symptoms, conditions, treatments, medications and insurance details. We&apos;ll talk about
          those with you when we call.
        </p>
      </div>

      {/* Contact details */}
      <div className="space-y-4 pt-1">
        <div>
          <label
            htmlFor="patient-name"
            className="block font-heading text-sm font-medium text-primary mb-1.5"
          >
            Your Name <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="patient-name"
            name="name"
            maxLength={FIELD_LIMITS.name}
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "error-patient-name" : undefined}
            placeholder="Jane Doe"
            className="block h-12 w-full rounded-2xl border border-surface-sand bg-surface-soft/40 px-4 text-base text-charcoal placeholder:text-charcoal-subtle/50 focus:border-primary focus:bg-surface-white focus:outline-none transition-colors"
          />
          {errors.name && (
            <p
              id="error-patient-name"
              role="alert"
              className="mt-1 flex items-center gap-1.5 text-xs text-red-600"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="patient-phone"
              className="block font-heading text-sm font-medium text-primary mb-1.5"
            >
              Phone Number <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id="patient-phone"
              name="phone"
              maxLength={FIELD_LIMITS.phone}
              type="tel"
              required
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "error-patient-phone" : undefined}
              placeholder="(555) 234-5678"
              className="block h-12 w-full rounded-2xl border border-surface-sand bg-surface-soft/40 px-4 text-base text-charcoal placeholder:text-charcoal-subtle/50 focus:border-primary focus:bg-surface-white focus:outline-none transition-colors"
            />
            {errors.phone && (
              <p
                id="error-patient-phone"
                role="alert"
                className="mt-1 flex items-center gap-1.5 text-xs text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.phone}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="patient-email"
              className="block font-heading text-sm font-medium text-primary mb-1.5"
            >
              Email Address
            </label>
            <input
              id="patient-email"
              name="email"
              maxLength={FIELD_LIMITS.email}
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jane@example.com"
              className="block h-12 w-full rounded-2xl border border-surface-sand bg-surface-soft/40 px-4 text-base text-charcoal placeholder:text-charcoal-subtle/50 focus:border-primary focus:bg-surface-white focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="preferred-date"
              className="block font-heading text-sm font-medium text-primary mb-1.5"
            >
              Preferred Date
            </label>
            <input
              id="preferred-date"
              name="preferredDate"
              type="date"
              min={todayIso}
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="block h-12 w-full rounded-2xl border border-surface-sand bg-surface-soft/40 px-4 text-base text-charcoal focus:border-primary focus:bg-surface-white focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label
              htmlFor="preferred-time"
              className="block font-heading text-sm font-medium text-primary mb-1.5"
            >
              Preferred Time
            </label>
            <select
              id="preferred-time"
              name="preferredTime"
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              className="block h-12 w-full rounded-2xl border border-surface-sand bg-surface-soft/40 px-4 text-base text-charcoal focus:border-primary focus:bg-surface-white focus:outline-none transition-colors"
            >
              <option value="">Any time</option>
              {PREFERRED_TIMES.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={!ready || isSubmitting}
          className="inline-flex h-13 min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-primary px-8 font-heading text-base font-medium text-white shadow-sm transition-all hover:bg-primary-dark disabled:opacity-60"
        >
          <span>{isSubmitting ? "Sending..." : "Request Appointment"}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      {submitError && <p role="alert" className="text-sm text-red-700">{submitError}</p>}
      {securityCheck.enabled && (
        <div>
          <div ref={securityCheck.box} />
          <p className="text-xs leading-relaxed text-charcoal-muted">
            This site is protected by hCaptcha and its{" "}
            <a href="https://www.hcaptcha.com/privacy" className="underline">Privacy Policy</a> and{" "}
            <a href="https://www.hcaptcha.com/terms" className="underline">Terms of Service</a> apply.
          </p>
        </div>
      )}
    </form>
  );
}

"use client";

import { useRef, useState, FormEvent } from "react";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { useRouter } from "next/navigation";
import { ArrowRight, AlertCircle } from "lucide-react";
import { trackConversionEvent } from "@/lib/analytics";
import { FIELD_LIMITS, PREFERRED_TIMES } from "@/lib/appointmentRequest.mjs";

// Web3Forms verifies tokens issued for this public site key on its free plan.
const WEB3FORMS_HCAPTCHA_SITE_KEY = "50b2fe65-b00b-4b9e-ad62-3ba471098be2";

interface FormErrors {
  name?: string;
  phone?: string;
}

export function AppointmentForm({ uiLocation = "appointment_page" }: { uiLocation?: string }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const captcha = useRef<HCaptcha>(null);
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaError, setCaptchaError] = useState("");

  const expireCaptcha = () => {
    setCaptchaToken("");
    setCaptchaError("The verification expired. Please complete hCaptcha again.");
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      nextErrors.phone = "Please enter a phone number with 10 to 15 digits.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting || !captchaToken || !validate()) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.has("botcheck")) return;
    if (!String(data.get("message") ?? "").trim()) {
      setSubmitError("Please enter a scheduling message.");
      return;
    }

    data.set("h-captcha-response", captchaToken);
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        signal: AbortSignal.timeout(15_000),
      });
      if (!response.ok || (await response.json())?.success !== true) {
        throw new Error("Web3Forms did not accept the request.");
      }
    } catch {
      // The previous attempt may have consumed this single-use token.
      setCaptchaToken("");
      captcha.current?.resetCaptcha();
      setSubmitError("We couldn't send your request. Please complete hCaptcha again and retry, or call the clinic.");
      setIsSubmitting(false);
      return;
    }

    trackConversionEvent("appointment_form_submit", { ui_location: uiLocation });
    router.push("/thank-you");
  };

  const todayIso = new Date().toISOString().split("T")[0];

  return (
    <form
      action="https://api.web3forms.com/submit"
      onSubmit={handleSubmit}
      method="post"
      aria-describedby="phi-notice"
      aria-label="Request a Dental Appointment"
      className="rounded-3xl bg-surface-white p-7 sm:p-10 border border-surface-sand/80 shadow-sm space-y-6"
    >
      <input type="hidden" name="access_key" value="2a0a96bc-e347-49c2-978e-c000e3853587" />
      <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
      <div className="border-b border-surface-sand/70 pb-4">
        <h2 className="font-heading text-2xl font-semibold text-primary">
          Request an Appointment
        </h2>
        <p className="mt-1 text-sm text-charcoal-muted">
          We&apos;ll contact you promptly to finalize your date and time.
        </p>
      </div>

      <div id="phi-notice" className="rounded-2xl border border-surface-sand bg-surface-soft p-4 text-sm leading-relaxed text-charcoal">
        <p className="font-semibold">Please do not submit any Protected Health Information (PHI).</p>
        <p className="mt-1">
          Web3Forms forwards your request by email. Leave out symptoms, conditions, treatments,
          medications and insurance details.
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
              Email Address <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id="patient-email"
              name="email"
              maxLength={FIELD_LIMITS.email}
              type="email"
              required
              autoComplete="email"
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

        <div>
          <label htmlFor="scheduling-message" className="block font-heading text-sm font-medium text-primary mb-1.5">
            Scheduling Message <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <textarea
            id="scheduling-message"
            name="message"
            required
            rows={3}
            maxLength={300}
            aria-describedby="phi-notice"
            placeholder="For example, Tuesdays after 2 pm work best."
            className="block w-full rounded-2xl border border-surface-sand bg-surface-soft/40 px-4 py-3 text-base text-charcoal placeholder:text-charcoal-subtle/50 focus:border-primary focus:bg-surface-white focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-sm text-charcoal-muted">Complete hCaptcha to send your request.</p>
        <HCaptcha
          ref={captcha}
          sitekey={WEB3FORMS_HCAPTCHA_SITE_KEY}
          reCaptchaCompat={false}
          sentry={false}
          size="compact"
          onVerify={(token) => {
            setCaptchaToken(token);
            setCaptchaError("");
            setSubmitError("");
          }}
          onExpire={expireCaptcha}
          onChalExpired={expireCaptcha}
          onError={() => {
            setCaptchaToken("");
            setCaptchaError("hCaptcha is unavailable. Please refresh the page or call the clinic.");
          }}
        />
        {captchaError && <p role="alert" className="text-sm text-red-700">{captchaError}</p>}
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={!captchaToken || isSubmitting}
          className="inline-flex h-13 min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-primary px-8 font-heading text-base font-medium text-white shadow-sm transition-all hover:bg-primary-dark disabled:opacity-60"
        >
          <span>{isSubmitting ? "Sending..." : "Request Appointment"}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      {submitError && <p role="alert" className="text-sm text-red-700">{submitError}</p>}
    </form>
  );
}

"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Calendar, ShieldCheck, AlertCircle, CheckCircle2 } from "lucide-react";
import { trackConversionEvent } from "@/lib/analytics";
import { clinicConfig } from "@/content/clinicConfig";

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  preferredDate?: string;
  patientType?: string;
  appointmentReason?: string;
}

export function AppointmentForm({ uiLocation = "appointment_page" }: { uiLocation?: string }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [patientType, setPatientType] = useState<"new" | "existing">("new");
  const [appointmentReason, setAppointmentReason] = useState(
    "Routine Cleaning & Exam"
  );
  const [honeypot, setHoneypot] = useState(""); // Anti-spam honeypot
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    const cleanPhone = phone.replace(/[^\d+]/g, "");
    if (!cleanPhone || cleanPhone.length < 10) {
      nextErrors.phone = "Please enter a valid 10-digit phone number.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!preferredDate) {
      nextErrors.preferredDate = "Please select a preferred appointment date.";
    }
    if (!appointmentReason) {
      nextErrors.appointmentReason = "Please select a general appointment reason.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot) return; // Silently drop automated bot submissions

    if (!validate()) return;

    setIsSubmitting(true);

    // Fire privacy-safe conversion event (ZERO PII/PHI included)
    trackConversionEvent("appointment_form_submit", {
      ui_location: uiLocation,
      patient_status_category: patientType,
    });

    try {
      await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          preferredDate,
          patientType,
          appointmentReason,
        }),
      });
    } catch {
      // Proceed to confirmation screen even in static preview environments
    }

    router.push("/thank-you");
  };

  // Minimum selectable date is today
  const todayIso = new Date().toISOString().split("T")[0];

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Request a Dental Appointment"
      className="rounded-3xl bg-surface-white p-6 sm:p-10"
    >
      <div className="border-b border-surface-sand pb-5">
        <h2 className="font-heading text-2xl font-semibold text-primary">
          Request Your Appointment
        </h2>
        <p className="mt-1.5 text-sm text-charcoal-muted">
          Complete the brief form below and our patient care coordinator at{" "}
          {clinicConfig.name} will contact you promptly to confirm your exact
          appointment time.
        </p>
      </div>

      {/* Honeypot field hidden from screen readers and visual users */}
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

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Field 1: Full Name */}
        <div className="sm:col-span-2">
          <label
            htmlFor="patient-name"
            className="block font-heading text-sm font-semibold text-primary"
          >
            Full Name <span className="text-red-700" aria-hidden="true">*</span>
          </label>
          <input
            id="patient-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "error-patient-name" : undefined}
            placeholder="Jane Doe"
            className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-surface-sand bg-surface-soft/50 px-4 py-2.5 text-base text-charcoal placeholder:text-charcoal-subtle focus:border-primary focus:bg-surface-white focus:outline-none"
          />
          {errors.name && (
            <p
              id="error-patient-name"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        {/* Field 2: Phone Number */}
        <div>
          <label
            htmlFor="patient-phone"
            className="block font-heading text-sm font-semibold text-primary"
          >
            Phone Number <span className="text-red-700" aria-hidden="true">*</span>
          </label>
          <input
            id="patient-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "error-patient-phone" : undefined}
            placeholder="(555) 234-5678"
            className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-surface-sand bg-surface-soft/50 px-4 py-2.5 text-base text-charcoal placeholder:text-charcoal-subtle focus:border-primary focus:bg-surface-white focus:outline-none"
          />
          {errors.phone && (
            <p
              id="error-patient-phone"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        {/* Field 3: Email Address */}
        <div>
          <label
            htmlFor="patient-email"
            className="block font-heading text-sm font-semibold text-primary"
          >
            Email Address <span className="text-red-700" aria-hidden="true">*</span>
          </label>
          <input
            id="patient-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "error-patient-email" : undefined}
            placeholder="jane@example.com"
            className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-surface-sand bg-surface-soft/50 px-4 py-2.5 text-base text-charcoal placeholder:text-charcoal-subtle focus:border-primary focus:bg-surface-white focus:outline-none"
          />
          {errors.email && (
            <p
              id="error-patient-email"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        {/* Field 4: Preferred Appointment Date */}
        <div>
          <label
            htmlFor="preferred-date"
            className="block font-heading text-sm font-semibold text-primary"
          >
            Preferred Appointment Date{" "}
            <span className="text-red-700" aria-hidden="true">*</span>
          </label>
          <input
            id="preferred-date"
            name="preferredDate"
            type="date"
            required
            min={todayIso}
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            aria-invalid={Boolean(errors.preferredDate)}
            aria-describedby={
              errors.preferredDate ? "error-preferred-date" : undefined
            }
            className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-surface-sand bg-surface-soft/50 px-4 py-2.5 text-base text-charcoal focus:border-primary focus:bg-surface-white focus:outline-none"
          />
          {errors.preferredDate && (
            <p
              id="error-preferred-date"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.preferredDate}</span>
            </p>
          )}
        </div>

        {/* Field 5: New or Existing Patient */}
        <div>
          <fieldset>
            <legend className="block font-heading text-sm font-semibold text-primary">
              Patient Status <span className="text-red-700" aria-hidden="true">*</span>
            </legend>
            <div className="mt-1.5 grid grid-cols-2 gap-2.5">
              <label
                className={`flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium transition-colors ${
                  patientType === "new"
                    ? "border-primary bg-primary text-white"
                    : "border-surface-sand bg-surface-soft/50 text-charcoal hover:border-primary/40"
                }`}
              >
                <input
                  type="radio"
                  name="patientType"
                  value="new"
                  checked={patientType === "new"}
                  onChange={() => setPatientType("new")}
                  className="sr-only"
                />
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>New Patient</span>
              </label>

              <label
                className={`flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium transition-colors ${
                  patientType === "existing"
                    ? "border-primary bg-primary text-white"
                    : "border-surface-sand bg-surface-soft/50 text-charcoal hover:border-primary/40"
                }`}
              >
                <input
                  type="radio"
                  name="patientType"
                  value="existing"
                  checked={patientType === "existing"}
                  onChange={() => setPatientType("existing")}
                  className="sr-only"
                />
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Existing Patient</span>
              </label>
            </div>
          </fieldset>
        </div>

        {/* Field 6: General Appointment Reason (Strict Non-PHI Categories) */}
        <div className="sm:col-span-2">
          <label
            htmlFor="appointment-reason"
            className="block font-heading text-sm font-semibold text-primary"
          >
            General Appointment Reason{" "}
            <span className="text-red-700" aria-hidden="true">*</span>
          </label>
          <select
            id="appointment-reason"
            name="appointmentReason"
            required
            value={appointmentReason}
            onChange={(e) => setAppointmentReason(e.target.value)}
            className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-surface-sand bg-surface-soft/50 px-4 py-2.5 text-base text-charcoal focus:border-primary focus:bg-surface-white focus:outline-none"
          >
            <option value="Routine Cleaning & Exam">
              Routine Cleaning & Comprehensive Exam
            </option>
            <option value="Emergency / Tooth Pain">
              Same-Day Emergency / Urgent Toothache
            </option>
            <option value="Crown, Filling, or Restorative Care">
              Restorative Care (Crown, Filling, Implant, or Root Canal)
            </option>
            <option value="Cosmetic Consultation (Veneers / Whitening / Bonding)">
              Cosmetic Consultation (Whitening, Veneers, or Bonding)
            </option>
            <option value="Invisalign / Clear Aligners">
              Invisalign® / Clear Aligner Consultation
            </option>
            <option value="Pediatric / Family Checkup">
              Child&apos;s Dental Checkup
            </option>
            <option value="Second Opinion Consultation">
              Second-Opinion Consultation
            </option>
          </select>
        </div>
      </div>

      {/* Privacy & Security Safeguard Notice */}
      <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-surface-soft p-3.5 text-xs leading-relaxed text-charcoal-muted">
        <ShieldCheck
          className="mt-0.5 h-4 w-4 shrink-0 text-primary"
          aria-hidden="true"
        />
        <p>
          <strong>Privacy Notice:</strong> For your security, this request form
          collects only general scheduling preferences. Please do not submit
          sensitive medical records, Social Security numbers, or detailed
          health history here; encrypted clinical intake forms are provided
          separately once your visit is confirmed.
        </p>
      </div>

      <div className="mt-6">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-heading text-base font-semibold text-white shadow-sm transition-colors hover:bg-primary-dark disabled:opacity-60"
        >
          <Calendar className="h-5 w-5 text-secondary-light" aria-hidden="true" />
          <span>
            {isSubmitting ? "Submitting Request..." : "Request Appointment"}
          </span>
        </button>
      </div>
    </form>
  );
}


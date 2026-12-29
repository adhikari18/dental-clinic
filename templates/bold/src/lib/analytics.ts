import { isPrivatePath } from "./patient-tools/privacy.mjs";

/**
 * HIPAA & Privacy-Conscious Marketing Analytics Layer
 * ----------------------------------------------------------------------------
 * Supports GA4, Google Tag Manager, and Google Ads conversion tracking.
 * STRICT SAFEGUARD: Never passes patient names, phone numbers, email addresses,
 * or specific medical/clinical symptoms in event payloads or URL parameters.
 */

export type ConversionEventName =
  | "call_click"
  | "appointment_button_click"
  | "appointment_form_submit"
  | "directions_click";

interface SafeEventMetadata {
  ui_location: string;
  page_path?: string;
  patient_status_category?: "new" | "existing" | "unspecified";
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackConversionEvent(
  eventName: ConversionEventName,
  metadata: SafeEventMetadata
) {
  if (typeof window === "undefined") return;

  // Analytics doesn't load on the patient tools or aftercare guides, so nothing is queued there either.
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  if (isPrivatePath(window.location.pathname.slice(basePath.length))) return;

  // Ensure only non-PII, non-PHI operational UI context is transmitted
  const safePayload = {
    event: eventName,
    ui_location: metadata.ui_location,
    page_path: metadata.page_path || window.location.pathname,
    ...(metadata.patient_status_category
      ? { patient_status_category: metadata.patient_status_category }
      : {}),
  };

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(safePayload);
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, {
      ui_location: safePayload.ui_location,
      page_path: safePayload.page_path,
      patient_status_category: safePayload.patient_status_category,
    });
  }
}


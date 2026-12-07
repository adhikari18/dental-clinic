/**
 * Appointment request handling shared by the Next.js route (local dev and `next start`)
 * and the Azure Function in /api (production). Plain JavaScript with no dependencies so
 * both runtimes can load the same file. `npm run sync-content` copies it to every
 * template and to /api; `npm run build:azure` refuses to build if the copies differ.
 */

export const MAX_BODY_BYTES = 10_000;
export const FIELD_LIMITS = { name: 100, phone: 30, email: 254, appointmentReason: 100, notes: 1000 };
/** Hidden form field that people never fill in; bots that fill every field do. */
export const HONEYPOT_FIELD = "clinic_website_url";

const WEBHOOK_TIMEOUT_MS = 10_000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const ok = { status: 200, body: { ok: true, message: "Appointment request received. Our coordinator will contact you shortly." } };
const fail = (status, error) => ({ status, body: { error } });

/** @param {unknown} value */
function optionalText(value) {
  if (value === undefined || value === null) return "";
  return typeof value === "string" ? value.trim() : null;
}

/** @param {string} value */
function isRealDate(value) {
  if (!DATE_PATTERN.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

/**
 * Validates a request body and returns the cleaned fields, or an error message.
 * @param {unknown} body
 * @returns {{ fields: { name: string, phone: string, email: string, preferredDate: string, appointmentReason: string, notes: string } } | { error: string }}
 */
export function validateAppointment(body) {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { error: "Invalid request body." };
  }
  const input = /** @type {Record<string, unknown>} */ (body);
  const name = optionalText(input.name);
  const phone = optionalText(input.phone);
  const email = optionalText(input.email);
  const preferredDate = optionalText(input.preferredDate);
  const appointmentReason = optionalText(input.appointmentReason);
  const notes = optionalText(input.notes);
  if ([name, phone, email, preferredDate, appointmentReason, notes].includes(null)) {
    return { error: "Invalid request body." };
  }
  const fields = {
    name: /** @type {string} */ (name),
    phone: /** @type {string} */ (phone),
    email: /** @type {string} */ (email),
    preferredDate: /** @type {string} */ (preferredDate),
    appointmentReason: /** @type {string} */ (appointmentReason),
    notes: /** @type {string} */ (notes),
  };

  if (!fields.name || !fields.phone) return { error: "Name and phone number are required." };
  if (fields.name.length < 2 || fields.name.length > FIELD_LIMITS.name) {
    return { error: `Please enter a name between 2 and ${FIELD_LIMITS.name} characters.` };
  }
  const phoneDigits = fields.phone.replace(/\D/g, "").length;
  if (fields.phone.length > FIELD_LIMITS.phone || phoneDigits < 10 || phoneDigits > 15) {
    return { error: "Please enter a valid phone number." };
  }
  if (fields.email && (fields.email.length > FIELD_LIMITS.email || !EMAIL_PATTERN.test(fields.email))) {
    return { error: "Please enter a valid email address." };
  }
  if (fields.preferredDate && !isRealDate(fields.preferredDate)) {
    return { error: "Please choose a valid preferred date." };
  }
  if (fields.appointmentReason.length > FIELD_LIMITS.appointmentReason) {
    return { error: "Please choose a shorter reason for your visit." };
  }
  if (fields.notes.length > FIELD_LIMITS.notes) {
    return { error: `Please keep notes under ${FIELD_LIMITS.notes} characters.` };
  }
  return { fields };
}

/**
 * Handles one appointment request end to end. Returns the HTTP status and JSON body to send.
 * Success is reported only after the clinic's webhook has accepted the request.
 *
 * @param {object} options
 * @param {string} options.rawBody          The request body as text.
 * @param {string | null} [options.contentLength] The Content-Length header, if any.
 * @param {string | undefined} options.webhookUrl
 * @param {typeof fetch} [options.fetchImpl]
 * @param {(message: string) => void} [options.logError] Receives messages without patient data.
 * @returns {Promise<{ status: number, body: Record<string, unknown> }>}
 */
export async function handleAppointmentRequest({ rawBody, contentLength, webhookUrl, fetchImpl = fetch, logError = () => {} }) {
  if (Number(contentLength) > MAX_BODY_BYTES || new TextEncoder().encode(rawBody).length > MAX_BODY_BYTES) {
    return fail(413, "Request is too large.");
  }

  let body;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return fail(400, "Invalid request body.");
  }

  // A filled honeypot means a bot. Answer as if it worked so the bot learns nothing.
  const honeypot = body?.[HONEYPOT_FIELD];
  if (typeof honeypot === "string" && honeypot.trim()) return ok;

  const result = validateAppointment(body);
  if ("error" in result) return fail(400, result.error);

  if (!webhookUrl) {
    logError("APPOINTMENT_WEBHOOK_URL is not set; the appointment request was not delivered.");
    return fail(503, "Online booking is unavailable. Please call the clinic.");
  }

  try {
    const response = await fetchImpl(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...result.fields, submittedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`Webhook returned HTTP ${response.status}`);
  } catch (error) {
    logError(`Appointment webhook delivery failed: ${error instanceof Error ? error.message : "unknown error"}`);
    return fail(502, "We couldn't send your request. Please try again or call the clinic.");
  }
  return ok;
}

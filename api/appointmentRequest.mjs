/**
 * Appointment request handling shared by the Next.js route (local dev and `next start`)
 * and the Azure Function in /api (production). Plain JavaScript with no dependencies so
 * both runtimes can load the same file. `npm run sync-content` copies it to every
 * template and to /api; `npm run build:azure` refuses to build if the copies differ.
 *
 * Only the contact and scheduling fields below are ever passed on. The form asks visitors not to
 * send Protected Health Information, so there is no reason for the visit and no notes: anything
 * else in a request is dropped here.
 */

export const MAX_BODY_BYTES = 10_000;
export const FIELD_LIMITS = { name: 100, phone: 30, email: 254 };
export const PREFERRED_TIMES = ["Morning", "Afternoon"];
/** Hidden form field that people never fill in; bots that fill every field do. */
export const HONEYPOT_FIELD = "clinic_website_url";

/** The public hCaptcha key, used by the form and checked by the server. Empty turns hCaptcha off. */
export const HCAPTCHA_SITE_KEY = "8490a2aa-474a-4118-b32e-26021b6adec8";

const EMAIL_API_VERSION = "2025-09-01";
const HCAPTCHA_URL = "https://api.hcaptcha.com/siteverify";
const HCAPTCHA_TOKEN_LIMIT = 8000;
const WEBHOOK_TIMEOUT_MS = 10_000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const ok = { status: 200, body: { ok: true, message: "Appointment request received. Our coordinator will contact you shortly." } };
const NOT_CONFIRMED = "The security check didn't pass. Please try again or call the clinic.";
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
 * @returns {{ fields: { name: string, phone: string, email: string, preferredDate: string, preferredTime: string } } | { error: string }}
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
  const preferredTime = optionalText(input.preferredTime);
  if ([name, phone, email, preferredDate, preferredTime].includes(null)) {
    return { error: "Invalid request body." };
  }
  const fields = {
    name: /** @type {string} */ (name),
    phone: /** @type {string} */ (phone),
    email: /** @type {string} */ (email),
    preferredDate: /** @type {string} */ (preferredDate),
    preferredTime: /** @type {string} */ (preferredTime),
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
  if (fields.preferredTime && !PREFERRED_TIMES.includes(fields.preferredTime)) {
    return { error: "Please choose a preferred time from the list." };
  }
  return { fields };
}

/**
 * The first address in X-Forwarded-For, without the port that Azure adds.
 * @param {string | null | undefined} header
 */
function visitorAddress(header) {
  const first = (header ?? "").split(",")[0].trim();
  const address = first.match(/^\[([\da-f:.]+)\](?::\d+)?$/i)?.[1] ?? first.replace(/^(\d+(?:\.\d+){3}):\d+$/, "$1");
  return /^(\d{1,3}(\.\d{1,3}){3}|[\da-f.]*:[\da-f:.]+)$/i.test(address) ? address : "";
}

/**
 * Where requests go and how they are checked, from the app settings. The three email settings go together.
 * @param {Record<string, string | undefined>} env
 */
export const deliveryFrom = (env) => ({
  webhookUrl: env.APPOINTMENT_WEBHOOK_URL,
  hcaptchaSecret: env.HCAPTCHA_SECRET_KEY,
  email: {
    connectionString: env.APPOINTMENT_EMAIL_CONNECTION_STRING,
    from: env.APPOINTMENT_EMAIL_FROM,
    to: env.APPOINTMENT_EMAIL_TO,
  },
});

/** @param {Uint8Array | ArrayBuffer} bytes */
const base64 = (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes)));

/**
 * Builds a signed request that emails the clinic through Azure Communication Services.
 * https://learn.microsoft.com/azure/communication-services/tutorials/hmac-header-tutorial
 * The subject carries no personal details, because subjects show in notifications and logs.
 *
 * @param {{ connectionString: string, from: string, to: string }} settings
 * @param {{ name: string, phone: string, email: string, preferredDate: string, preferredTime: string }} fields
 */
async function emailRequest(settings, fields) {
  const endpoint = /endpoint=([^;]+)/i.exec(settings.connectionString)?.[1];
  const key = /accesskey=([^;]+)/i.exec(settings.connectionString)?.[1];
  if (!endpoint || !key) throw new Error("APPOINTMENT_EMAIL_CONNECTION_STRING is not a valid connection string");
  const url = new URL(`/emails:send?api-version=${EMAIL_API_VERSION}`, endpoint);
  const line = (/** @type {string} */ value) => value.replace(/\s+/g, " ") || "Not given";
  const body = JSON.stringify({
    senderAddress: settings.from.trim(),
    recipients: { to: settings.to.split(",").map((address) => ({ address: address.trim() })).filter((r) => r.address) },
    content: {
      subject: "New appointment request from the website",
      plainText: [
        "Someone asked for an appointment on the website. Please call them to arrange it.",
        "",
        `Name: ${line(fields.name)}`,
        `Phone: ${line(fields.phone)}`,
        `Email: ${line(fields.email)}`,
        `Preferred date: ${line(fields.preferredDate)}`,
        `Preferred time: ${fields.preferredTime || "Any time"}`,
        "",
        "Please don't discuss health details by email.",
      ].join("\n"),
    },
    userEngagementTrackingDisabled: true,
  });
  const encoder = new TextEncoder();
  const { subtle } = globalThis.crypto;
  const date = new Date().toUTCString();
  const hash = base64(await subtle.digest("SHA-256", encoder.encode(body)));
  const secret = await subtle.importKey("raw", Uint8Array.from(atob(key), (c) => c.charCodeAt(0)), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = base64(await subtle.sign("HMAC", secret, encoder.encode(`POST\n${url.pathname}${url.search}\n${date};${url.host};${hash}`)));
  return {
    url: url.href,
    body,
    headers: {
      "Content-Type": "application/json",
      "x-ms-date": date,
      "x-ms-content-sha256": hash,
      Authorization: `HMAC-SHA256 SignedHeaders=x-ms-date;host;x-ms-content-sha256&Signature=${signature}`,
    },
  };
}

/**
 * Handles one appointment request end to end. Returns the HTTP status and JSON body to send.
 * Success is reported only after the email service, or the clinic's webhook, has accepted the
 * request. If both are set up, the email is used.
 *
 * @param {object} options
 * @param {string} options.rawBody          The request body as text.
 * @param {string | null} [options.contentLength] The Content-Length header, if any.
 * @param {string | undefined} [options.webhookUrl]
 * @param {{ connectionString?: string, from?: string, to?: string }} [options.email]
 * @param {string | undefined} [options.hcaptchaSecret] When set, requests must pass hCaptcha.
 * @param {string} [options.hcaptchaSiteKey]
 * @param {string | null} [options.forwardedFor] The X-Forwarded-For header, for the visitor's address.
 * @param {typeof fetch} [options.fetchImpl]
 * @param {(message: string) => void} [options.logError] Receives messages without patient data.
 * @returns {Promise<{ status: number, body: Record<string, unknown> }>}
 */
export async function handleAppointmentRequest({ rawBody, contentLength, webhookUrl, email = {}, hcaptchaSecret, hcaptchaSiteKey = HCAPTCHA_SITE_KEY, forwardedFor, fetchImpl = fetch, logError = () => {} }) {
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

  const { connectionString, from, to } = email;
  const emailReady = connectionString && from && to;
  // A half-finished email setup must not quietly send requests somewhere else.
  if (!emailReady && (connectionString || from || to || !webhookUrl)) {
    logError("Appointment delivery is not set up; the request was not delivered. Set all three APPOINTMENT_EMAIL_ settings, or APPOINTMENT_WEBHOOK_URL.");
    return fail(503, "Online booking is unavailable. Please call the clinic.");
  }

  if (hcaptchaSecret) {
    const token = body["h-captcha-response"];
    if (typeof token !== "string" || !token || token.length > HCAPTCHA_TOKEN_LIMIT) return fail(403, NOT_CONFIRMED);
    try {
      // Only the proof and the visitor's address go to hCaptcha, never what the visitor typed.
      const remoteip = visitorAddress(forwardedFor);
      const response = await fetchImpl(HCAPTCHA_URL, {
        method: "POST",
        body: new URLSearchParams({
          secret: hcaptchaSecret,
          response: token,
          sitekey: hcaptchaSiteKey,
          ...(remoteip ? { remoteip } : {}),
        }),
        signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
      });
      const answer = await response.json();
      if (answer.success !== true) {
        const codes = Array.isArray(answer["error-codes"]) ? answer["error-codes"].join(", ") : "";
        // These mean the setup is wrong, not the visitor.
        if (/secret|bad-request|remoteip|not-using-dummy-passcode/.test(codes)) throw new Error(codes);
        return fail(403, NOT_CONFIRMED);
      }
    } catch (error) {
      logError(`hCaptcha check failed: ${error instanceof Error ? error.message : "unknown error"}`);
      return fail(502, "We couldn't send your request. Please try again or call the clinic.");
    }
  }

  try {
    const request = emailReady
      ? await emailRequest({ connectionString, from, to }, result.fields)
      : {
          url: /** @type {string} */ (webhookUrl),
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...result.fields, submittedAt: new Date().toISOString() }),
        };
    const response = await fetchImpl(request.url, {
      method: "POST",
      headers: request.headers,
      body: request.body,
      signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`the service returned HTTP ${response.status}`);
  } catch (error) {
    logError(`Appointment delivery failed: ${error instanceof Error ? error.message : "unknown error"}`);
    return fail(502, "We couldn't send your request. Please try again or call the clinic.");
  }
  return ok;
}

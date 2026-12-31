import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash, createHmac } from "node:crypto";
import { deliveryFrom, handleAppointmentRequest, MAX_BODY_BYTES } from "../api/appointmentRequest.mjs";

const webhookUrl = "https://hooks.example.test/appointments";
const valid = {
  name: "  Jane Doe ",
  phone: "(555) 234-5678",
  email: "jane@example.com",
  preferredDate: "2027-01-15",
  preferredTime: "Morning",
};

/** Records webhook calls and answers with the given status, or throws. */
function fakeWebhook(status = 200) {
  const calls = [];
  const fetchImpl = async (url, init) => {
    calls.push({ url, payload: JSON.parse(init.body) });
    if (status === "network-error") throw new TypeError("fetch failed");
    return new Response(null, { status });
  };
  return { calls, fetchImpl };
}

const send = (body, options = {}) =>
  handleAppointmentRequest({
    rawBody: typeof body === "string" ? body : JSON.stringify(body),
    webhookUrl,
    ...options,
  });

test("forwards cleaned fields and reports success once the webhook accepts them", async () => {
  const webhook = fakeWebhook(200);
  const result = await send({ ...valid, extra: "dropped" }, { fetchImpl: webhook.fetchImpl });
  assert.equal(result.status, 200);
  assert.equal(webhook.calls.length, 1);
  const { submittedAt, ...payload } = webhook.calls[0].payload;
  assert.deepEqual(payload, { ...valid, name: "Jane Doe" });
  assert.ok(!Number.isNaN(Date.parse(submittedAt)));
});

test("health details are never passed on, even if a request contains them", async () => {
  const webhook = fakeWebhook(200);
  const result = await send({ ...valid, appointmentReason: "Tooth Pain", notes: "I take warfarin", symptoms: "swelling" }, { fetchImpl: webhook.fetchImpl });
  assert.equal(result.status, 200);
  assert.deepEqual(Object.keys(webhook.calls[0].payload).sort(), ["email", "name", "phone", "preferredDate", "preferredTime", "submittedAt"]);
});

test("accepts a request with only name and phone", async () => {
  const webhook = fakeWebhook(200);
  const result = await send({ name: "Jane Doe", phone: "555-234-5678" }, { fetchImpl: webhook.fetchImpl });
  assert.equal(result.status, 200);
  assert.equal(webhook.calls[0].payload.email, "");
});

test("fails with 503 when no webhook is configured", async () => {
  const errors = [];
  const result = await send(valid, { webhookUrl: "", logError: (m) => errors.push(m) });
  assert.equal(result.status, 503);
  assert.equal(errors.length, 1);
});

test("fails with 502 when the webhook rejects the request", async () => {
  const webhook = fakeWebhook(500);
  const result = await send(valid, { fetchImpl: webhook.fetchImpl });
  assert.equal(result.status, 502);
});

test("fails with 502 when the webhook cannot be reached", async () => {
  const webhook = fakeWebhook("network-error");
  const result = await send(valid, { fetchImpl: webhook.fetchImpl });
  assert.equal(result.status, 502);
});

test("log messages never contain patient details", async () => {
  const errors = [];
  await send(valid, { fetchImpl: fakeWebhook(500).fetchImpl, logError: (m) => errors.push(m) });
  assert.equal(errors.length, 1);
  for (const value of Object.values(valid)) assert.ok(!errors[0].includes(value.trim()));
});

test("a filled honeypot looks successful but is not forwarded", async () => {
  const webhook = fakeWebhook(200);
  const result = await send({ ...valid, clinic_website_url: "https://spam.example" }, { fetchImpl: webhook.fetchImpl });
  assert.equal(result.status, 200);
  assert.equal(webhook.calls.length, 0);
});

test("rejects oversized requests", async () => {
  const webhook = fakeWebhook(200);
  const big = await send({ ...valid, extra: "x".repeat(MAX_BODY_BYTES) }, { fetchImpl: webhook.fetchImpl });
  assert.equal(big.status, 413);
  const declared = await send(valid, { contentLength: String(MAX_BODY_BYTES + 1), fetchImpl: webhook.fetchImpl });
  assert.equal(declared.status, 413);
  assert.equal(webhook.calls.length, 0);
});

test("rejects invalid input with a message and does not call the webhook", async () => {
  const webhook = fakeWebhook(200);
  const cases = [
    ["not json", "{"],
    ["array body", []],
    ["null body", null],
    ["missing phone", { name: "Jane Doe" }],
    ["one-letter name", { ...valid, name: "J" }],
    ["long name", { ...valid, name: "J".repeat(101) }],
    ["non-string name", { ...valid, name: ["Jane"] }],
    ["short phone", { ...valid, phone: "555-1234" }],
    ["long phone", { ...valid, phone: "5".repeat(31) }],
    ["bad email", { ...valid, email: "jane@" }],
    ["impossible date", { ...valid, preferredDate: "2027-02-30" }],
    ["wrong date format", { ...valid, preferredDate: "01/15/2027" }],
    ["unlisted time", { ...valid, preferredTime: "Morning, my tooth hurts" }],
  ];
  for (const [label, body] of cases) {
    const result = await send(body, { fetchImpl: webhook.fetchImpl });
    assert.equal(result.status, 400, label);
    assert.equal(typeof result.body.error, "string", label);
  }
  assert.equal(webhook.calls.length, 0);
});

const email = {
  connectionString: `endpoint=https://clinic.example.test/;accesskey=${Buffer.from("test-key").toString("base64")}`,
  from: "DoNotReply@clinic.example.test",
  to: "desk@clinic.example.test, manager@clinic.example.test",
};

test("emails the contact details, correctly signed, instead of using the webhook", async () => {
  let call;
  const fetchImpl = async (url, init) => ((call = { url, init }), new Response("{}", { status: 202 }));
  const result = await send({ ...valid, name: "Jane\nPhone: 000", notes: "I take warfarin" }, { email, fetchImpl });
  assert.equal(result.status, 200);
  assert.equal(call.url, "https://clinic.example.test/emails:send?api-version=2025-09-01");
  const message = JSON.parse(call.init.body);
  assert.deepEqual(message.recipients.to.map((r) => r.address), ["desk@clinic.example.test", "manager@clinic.example.test"]);
  assert.equal(message.senderAddress, email.from);
  for (const value of ["Jane Phone: 000", valid.phone, valid.email, valid.preferredDate, valid.preferredTime]) {
    assert.ok(message.content.plainText.includes(value), value);
    assert.ok(!message.content.subject.includes(value), value);
  }
  assert.ok(!call.init.body.includes("warfarin"));

  const { headers } = call.init;
  const hash = createHash("sha256").update(call.init.body).digest("base64");
  assert.equal(headers["x-ms-content-sha256"], hash);
  const signed = `POST\n/emails:send?api-version=2025-09-01\n${headers["x-ms-date"]};clinic.example.test;${hash}`;
  assert.ok(headers.Authorization.endsWith(`&Signature=${createHmac("sha256", "test-key").update(signed).digest("base64")}`));
});

test("a half-finished email setup fails instead of falling back to the webhook", async () => {
  const webhook = fakeWebhook(200);
  for (const missing of ["connectionString", "from", "to"]) {
    const result = await send(valid, { email: { ...email, [missing]: undefined }, fetchImpl: webhook.fetchImpl });
    assert.equal(result.status, 503, missing);
  }
  assert.equal(webhook.calls.length, 0);
});

test("an email that is refused fails with 502 and logs neither details nor keys", async () => {
  const errors = [];
  for (const settings of [email, { ...email, connectionString: "wrong secret-value" }]) {
    const result = await send(valid, { email: settings, fetchImpl: async () => new Response(null, { status: 401 }), logError: (m) => errors.push(m) });
    assert.equal(result.status, 502);
  }
  for (const value of [...Object.values(valid).map((v) => v.trim()), email.connectionString, "secret-value"]) assert.ok(!errors.join().includes(value));
});

test("delivery settings come from the environment", () => {
  const env = { APPOINTMENT_EMAIL_CONNECTION_STRING: "c", APPOINTMENT_EMAIL_FROM: "f", APPOINTMENT_EMAIL_TO: "t" };
  assert.deepEqual(deliveryFrom(env), { webhookUrl: undefined, hcaptchaSecret: undefined, email: { connectionString: "c", from: "f", to: "t" } });
});

/** Answers hCaptcha's check with `answer` and accepts everything else, recording each call. */
function fakeHcaptcha(answer) {
  const calls = [];
  const fetchImpl = async (url, init) => {
    calls.push({ url: String(url), payload: init.body instanceof URLSearchParams ? Object.fromEntries(init.body) : JSON.parse(init.body) });
    if (!String(url).includes("siteverify")) return new Response(null, { status: 200 });
    if (answer === "network-error") throw new TypeError("fetch failed");
    return Response.json(answer);
  };
  return { calls, fetchImpl };
}

test("a request that passes hCaptcha is delivered, and hCaptcha sees only the proof", async () => {
  const { calls, fetchImpl } = fakeHcaptcha({ success: true });
  const result = await send({ ...valid, "h-captcha-response": "proof" }, { hcaptchaSecret: "s3cret", hcaptchaSiteKey: "site", forwardedFor: "203.0.113.10:5123, 10.0.0.1", fetchImpl });
  assert.equal(result.status, 200);
  assert.equal(calls.length, 2);
  assert.deepEqual(calls[0].payload, { secret: "s3cret", response: "proof", sitekey: "site", remoteip: "203.0.113.10" });
  assert.ok(!("h-captcha-response" in calls[1].payload));
});

test("a request without a valid hCaptcha proof is never delivered", async () => {
  const cases = [
    [{ success: true }, undefined, 403, 0],
    [{ success: true }, "x".repeat(8001), 403, 0],
    [{ success: true }, ["proof"], 403, 0],
    [{ success: false, "error-codes": ["already-seen-response"] }, "used", 403, 1],
    [{ success: false, "error-codes": ["invalid-input-secret"] }, "proof", 502, 1],
    ["network-error", "proof", 502, 1],
  ];
  for (const [answer, proof, status, count] of cases) {
    const { calls, fetchImpl } = fakeHcaptcha(answer);
    const errors = [];
    const result = await send({ ...valid, "h-captcha-response": proof }, { hcaptchaSecret: "s3cret", fetchImpl, logError: (m) => errors.push(m) });
    assert.equal(result.status, status);
    assert.equal(calls.length, count);
    assert.equal(errors.length, status === 502 ? 1 : 0);
    assert.ok(!errors.join().includes("s3cret"));
  }
});

test("only a real visitor address is passed to hCaptcha", async () => {
  const cases = [["198.51.100.7", "198.51.100.7"], ["[2001:db8::1]:443", "2001:db8::1"], ["2001:db8::1", "2001:db8::1"], ["unknown", undefined], [null, undefined]];
  for (const [forwardedFor, expected] of cases) {
    const { calls, fetchImpl } = fakeHcaptcha({ success: true });
    await send({ ...valid, "h-captcha-response": "proof" }, { hcaptchaSecret: "s3cret", forwardedFor, fetchImpl });
    assert.equal(calls[0].payload.remoteip, expected);
  }
});

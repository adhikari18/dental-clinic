import { test } from "node:test";
import assert from "node:assert/strict";
import { handleAppointmentRequest, MAX_BODY_BYTES } from "../api/appointmentRequest.mjs";

const webhookUrl = "https://hooks.example.test/appointments";
const valid = {
  name: "  Jane Doe ",
  phone: "(555) 234-5678",
  email: "jane@example.com",
  preferredDate: "2027-01-15",
  appointmentReason: "Checkup & Cleaning",
  notes: "Mornings preferred",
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
  const big = await send({ ...valid, notes: "x".repeat(MAX_BODY_BYTES) }, { fetchImpl: webhook.fetchImpl });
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
    ["long reason", { ...valid, appointmentReason: "x".repeat(101) }],
    ["long notes", { ...valid, notes: "x".repeat(1001) }],
  ];
  for (const [label, body] of cases) {
    const result = await send(body, { fetchImpl: webhook.fetchImpl });
    assert.equal(result.status, 400, label);
    assert.equal(typeof result.body.error, "string", label);
  }
  assert.equal(webhook.calls.length, 0);
});

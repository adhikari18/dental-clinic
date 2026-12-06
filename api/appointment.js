const { app } = require("@azure/functions");

app.http("appointment", {
  methods: ["POST"],
  authLevel: "anonymous",
  async handler(request, context) {
    let body;
    try {
      body = await request.json();
    } catch {
      return { status: 400, jsonBody: { error: "Invalid request body." } };
    }

    const { name, phone, email, preferredDate, appointmentReason, notes } = body ?? {};
    if (typeof name !== "string" || !name.trim() || typeof phone !== "string" || !phone.trim()) {
      return { status: 400, jsonBody: { error: "Name and phone number are required." } };
    }

    const webhookUrl = process.env.APPOINTMENT_WEBHOOK_URL;
    if (!webhookUrl) {
      return { status: 503, jsonBody: { error: "Online booking is unavailable. Please call the clinic." } };
    }

    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name, phone, email, preferredDate, appointmentReason, notes,
          submittedAt: new Date().toISOString(),
        }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!response.ok) throw new Error(`Webhook returned HTTP ${response.status}`);
      return { jsonBody: { ok: true } };
    } catch {
      context.error("Appointment webhook delivery failed.");
      return { status: 502, jsonBody: { error: "Unable to process request at this time." } };
    }
  },
});

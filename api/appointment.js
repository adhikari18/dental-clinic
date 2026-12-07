const { app } = require("@azure/functions");

// appointmentRequest.mjs is a copy of templates/editorial/src/lib/appointmentRequest.mjs,
// kept in step by `npm run sync-content` and checked by `npm run build:azure`.
const shared = import("./appointmentRequest.mjs");

app.http("appointment", {
  methods: ["POST"],
  authLevel: "anonymous",
  async handler(request, context) {
    const { handleAppointmentRequest } = await shared;
    const result = await handleAppointmentRequest({
      rawBody: await request.text(),
      contentLength: request.headers.get("content-length"),
      webhookUrl: process.env.APPOINTMENT_WEBHOOK_URL,
      logError: (message) => context.error(message),
    });
    return { status: result.status, jsonBody: result.body };
  },
});

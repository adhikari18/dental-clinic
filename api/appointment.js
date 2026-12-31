const { app } = require("@azure/functions");

// appointmentRequest.mjs is a copy of templates/editorial/src/lib/appointmentRequest.mjs,
// kept in step by `npm run sync-content` and checked by `npm run build:azure`.
const shared = import("./appointmentRequest.mjs");

app.http("appointment", {
  methods: ["POST"],
  authLevel: "anonymous",
  async handler(request, context) {
    const { deliveryFrom, handleAppointmentRequest } = await shared;
    const result = await handleAppointmentRequest({
      rawBody: await request.text(),
      contentLength: request.headers.get("content-length"),
      forwardedFor: request.headers.get("x-forwarded-for"),
      ...deliveryFrom(process.env),
      logError: (message) => context.error(message),
    });
    return { status: result.status, jsonBody: result.body };
  },
});

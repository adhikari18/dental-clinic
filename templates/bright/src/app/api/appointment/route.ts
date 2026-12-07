import { NextResponse } from "next/server";
import { handleAppointmentRequest } from "@/lib/appointmentRequest.mjs";

// Used by `next dev` and `next start`. The Azure deployment serves the same logic from /api.
export async function POST(request: Request) {
  const result = await handleAppointmentRequest({
    rawBody: await request.text(),
    contentLength: request.headers.get("content-length"),
    webhookUrl: process.env.APPOINTMENT_WEBHOOK_URL,
    logError: (message) => console.error(`[appointment] ${message}`),
  });
  return NextResponse.json(result.body, { status: result.status });
}

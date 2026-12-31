import { NextResponse } from "next/server";
import { deliveryFrom, handleAppointmentRequest } from "@/lib/appointmentRequest.mjs";

// Used by `next dev` and `next start`. The Azure deployment serves the same logic from /api.
export async function POST(request: Request) {
  const result = await handleAppointmentRequest({
    rawBody: await request.text(),
    contentLength: request.headers.get("content-length"),
    ...deliveryFrom(process.env),
    forwardedFor: request.headers.get("x-forwarded-for"),
    // hCaptcha's public test keys, to match the one the form uses in development.
    ...(process.env.NODE_ENV === "development"
      ? { hcaptchaSecret: "0x0000000000000000000000000000000000000000", hcaptchaSiteKey: "10000000-ffff-ffff-ffff-000000000001" }
      : {}),
    logError: (message) => console.error(`[appointment] ${message}`),
  });
  return NextResponse.json(result.body, { status: result.status });
}

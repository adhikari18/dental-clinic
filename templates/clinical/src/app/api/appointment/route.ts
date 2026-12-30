import { NextResponse } from "next/server";
import { deliveryFrom, handleAppointmentRequest } from "@/lib/appointmentRequest.mjs";

// Used by `next dev` and `next start`. The Azure deployment serves the same logic from /api.
export async function POST(request: Request) {
  const result = await handleAppointmentRequest({
    rawBody: await request.text(),
    contentLength: request.headers.get("content-length"),
    ...deliveryFrom(process.env),
    // Cloudflare's public test secret, to match the test key the form uses in development.
    ...(process.env.NODE_ENV === "development" ? { turnstileSecret: "1x0000000000000000000000000000000AA" } : {}),
    logError: (message) => console.error(`[appointment] ${message}`),
  });
  return NextResponse.json(result.body, { status: result.status });
}

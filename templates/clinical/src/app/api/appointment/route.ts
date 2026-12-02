import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      name,
      phone,
      email,
      preferredDate,
      appointmentReason,
      notes,
    } = body;

    if (!name || !phone) {
      return NextResponse.json(
        { error: "Name and phone number are required." },
        { status: 400 }
      );
    }

    // Optional integration with clinic scheduling webhook if configured in .env
    const webhookUrl = process.env.APPOINTMENT_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          preferredDate,
          appointmentReason,
          notes,
          submittedAt: new Date().toISOString(),
        }),
      });
    }

    return NextResponse.json({
      ok: true,
      message:
        "Appointment request received. Our coordinator will contact you shortly.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process request at this time." },
      { status: 500 }
    );
  }
}

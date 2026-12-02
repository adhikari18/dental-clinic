"use client";

import Link from "next/link";
import { Phone, CalendarCheck } from "lucide-react";
import { clinicConfig } from "@/content/clinicConfig";
import { trackConversionEvent } from "@/lib/analytics";

export function MobileStickyCTA() {
  return (
    <div
      role="region"
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-surface-sand bg-white/95 p-3 backdrop-blur lg:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <a
          href={clinicConfig.contact.phoneHref}
          onClick={() => trackConversionEvent("call_click", { ui_location: "mobile_sticky" })}
          className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-sky-subtle font-heading text-base font-extrabold text-primary"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
          Call
        </a>
        <Link
          href="/book-appointment"
          onClick={() => trackConversionEvent("appointment_button_click", { ui_location: "mobile_sticky" })}
          className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-secondary font-heading text-base font-extrabold text-primary-dark"
        >
          <CalendarCheck className="h-5 w-5" aria-hidden="true" />
          Book
        </Link>
      </div>
    </div>
  );
}

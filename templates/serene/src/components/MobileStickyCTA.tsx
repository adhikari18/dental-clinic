"use client";

import Link from "next/link";
import { clinicConfig } from "@/content/clinicConfig";
import { trackConversionEvent } from "@/lib/analytics";

export function MobileStickyCTA() {
  return (
    <div
      role="region"
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-surface-sand bg-surface-soft/95 p-3 backdrop-blur lg:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <a
          href={clinicConfig.contact.phoneHref}
          onClick={() =>
            trackConversionEvent("call_click", { ui_location: "mobile_sticky" })
          }
          className="inline-flex min-h-[48px] items-center justify-center rounded-sm border border-primary/40 text-[13px] font-medium uppercase tracking-[0.18em] text-primary"
        >
          Call
        </a>
        <Link
          href="/book-appointment"
          onClick={() =>
            trackConversionEvent("appointment_button_click", {
              ui_location: "mobile_sticky",
            })
          }
          className="inline-flex min-h-[48px] items-center justify-center rounded-sm bg-primary text-[13px] font-medium uppercase tracking-[0.18em] text-white"
        >
          Book
        </Link>
      </div>
    </div>
  );
}

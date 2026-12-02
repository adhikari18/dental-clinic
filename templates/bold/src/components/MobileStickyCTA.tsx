"use client";

import Link from "next/link";
import { clinicConfig } from "@/content/clinicConfig";
import { trackConversionEvent } from "@/lib/analytics";

export function MobileStickyCTA() {
  return (
    <div
      role="region"
      aria-label="Quick actions"
      className="fixed inset-x-2 bottom-2 z-40 rounded-2xl border border-surface-sand bg-white/95 p-2 shadow-editorial backdrop-blur lg:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2">
        <a
          href={clinicConfig.contact.phoneHref}
          onClick={() =>
            trackConversionEvent("call_click", { ui_location: "mobile_sticky" })
          }
          className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-surface-sandLight font-heading text-base font-bold text-primary"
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
          className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-primary font-heading text-base font-bold text-white"
        >
          Book
        </Link>
      </div>
    </div>
  );
}

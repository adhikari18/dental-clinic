"use client";

import { MapPin, Phone, Clock } from "lucide-react";
import { clinicConfig } from "@/content/clinicConfig";
import { trackConversionEvent } from "@/lib/analytics";

/** Bento tiles: address (white), contact (ink), hours (lime). */
export function VisitInfo({ dark = false }: { dark?: boolean }) {
  const first = dark ? "bg-white/5 text-white" : "border border-surface-sand bg-white";
  const firstMuted = dark ? "text-white/70" : "text-charcoal-muted";
  const firstStrong = dark ? "text-white" : "text-primary";

  return (
    <div className="grid gap-3 md:grid-cols-3">
      <div className={`flex flex-col gap-3 rounded-[1.75rem] p-7 ${first}`}>
        <MapPin className={`h-6 w-6 ${firstStrong}`} aria-hidden="true" />
        <h3 className={`mt-4 font-heading text-sm font-bold uppercase tracking-wide ${firstMuted}`}>Address</h3>
        <address className={`not-italic font-heading text-xl font-bold leading-snug ${firstStrong}`}>
          {clinicConfig.name}
          <br />
          {clinicConfig.address.fullFormatted}
        </address>
        <p className={`text-[15px] ${firstMuted}`}>{clinicConfig.address.parkingNote}</p>
        <a
          href={clinicConfig.urls.googleMapsDirections}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversionEvent("directions_click", { ui_location: "visit_info" })}
          className={`mt-auto font-heading font-bold underline decoration-secondary decoration-4 underline-offset-4 ${firstStrong}`}
        >
          Get directions
        </a>
      </div>

      <div className="flex flex-col gap-3 rounded-[1.75rem] bg-primary p-7 text-white">
        <Phone className="h-6 w-6 text-secondary" aria-hidden="true" />
        <h3 className="mt-4 font-heading text-sm font-bold uppercase tracking-wide !text-white/70">Contact</h3>
        <a
          href={clinicConfig.contact.phoneHref}
          onClick={() => trackConversionEvent("call_click", { ui_location: "visit_info" })}
          className="font-heading text-3xl font-bold text-secondary hover:underline"
        >
          {clinicConfig.contact.phoneDisplay}
        </a>
        <a href={`mailto:${clinicConfig.contact.email}`} className="text-[15px] text-white/80 hover:underline">
          {clinicConfig.contact.email}
        </a>
        <p className="mt-auto pt-4 text-sm text-white/70">{clinicConfig.contact.emergencyNote}</p>
      </div>

      <div className="flex flex-col gap-3 rounded-[1.75rem] bg-secondary p-7 text-primary">
        <Clock className="h-6 w-6" aria-hidden="true" />
        <h3 className="mt-4 font-heading text-sm font-bold uppercase tracking-wide text-primary/70">Hours</h3>
        <dl className="space-y-3">
          {clinicConfig.hours.map((h) => (
            <div key={h.days}>
              <dt className="font-heading font-bold">{h.days}</dt>
              <dd className="text-[15px] text-primary/80">{h.isClosed ? "Closed" : h.hours}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

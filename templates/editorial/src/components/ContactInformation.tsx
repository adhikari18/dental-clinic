"use client";

import { clinicConfig } from "@/content/clinicConfig";
import { trackConversionEvent } from "@/lib/analytics";

export function VisitInfo({ dark = false }: { dark?: boolean }) {
  const label = dark ? "text-secondary-light" : "text-secondary-dark";
  const muted = dark ? "text-surface-sand" : "text-charcoal-muted";
  const strong = dark ? "text-white" : "text-primary";
  const head = `text-xs font-semibold uppercase tracking-[0.16em] ${label}`;

  return (
    <div className="grid gap-12 sm:grid-cols-2">
      <div className="space-y-8">
        <div className="space-y-2">
          <p className={head}>Address</p>
          <address className={`not-italic text-lg leading-relaxed ${strong}`}>
            {clinicConfig.name}
            <br />
            {clinicConfig.address.fullFormatted}
          </address>
          <p className={`text-[15px] ${muted}`}>{clinicConfig.address.parkingNote}</p>
          <a
            href={clinicConfig.urls.googleMapsDirections}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversionEvent("directions_click", { ui_location: "visit_info" })
            }
            className={`inline-block text-[15px] font-medium underline underline-offset-4 ${strong}`}
          >
            Get directions
          </a>
        </div>
        <div className="space-y-2">
          <p className={head}>Contact</p>
          <p className="text-lg">
            <a
              href={clinicConfig.contact.phoneHref}
              onClick={() =>
                trackConversionEvent("call_click", { ui_location: "visit_info" })
              }
              className={`font-medium hover:underline ${strong}`}
            >
              {clinicConfig.contact.phoneDisplay}
            </a>
          </p>
          <p className={`text-[15px] ${muted}`}>
            <a href={`mailto:${clinicConfig.contact.email}`} className="hover:underline">
              {clinicConfig.contact.email}
            </a>
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <p className={head}>Hours</p>
        <dl className="space-y-3 text-[15px]">
          {clinicConfig.hours.map((h) => (
            <div key={h.days} className="flex justify-between gap-6">
              <dt className={strong}>{h.days}</dt>
              <dd className={`text-right ${muted}`}>{h.isClosed ? "Closed" : h.hours}</dd>
            </div>
          ))}
        </dl>
        <p className={`pt-3 text-sm ${muted}`}>{clinicConfig.contact.emergencyNote}</p>
      </div>
    </div>
  );
}

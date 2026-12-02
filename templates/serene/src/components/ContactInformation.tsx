"use client";

import { clinicConfig } from "@/content/clinicConfig";
import { trackConversionEvent } from "@/lib/analytics";

export function VisitInfo({ dark = false }: { dark?: boolean }) {
  const label = dark ? "text-secondary-light" : "text-secondary-dark";
  const muted = dark ? "text-white/75" : "text-charcoal-muted";
  const strong = dark ? "text-white" : "text-primary";
  const head = `text-[12px] uppercase tracking-[0.26em] ${label}`;

  return (
    <div className="grid gap-12 sm:grid-cols-2">
      <div className="space-y-10">
        <div className="space-y-3">
          <p className={head}>Address</p>
          <address className={`not-italic font-heading text-xl leading-relaxed ${strong}`}>
            {clinicConfig.name}
            <br />
            {clinicConfig.address.fullFormatted}
          </address>
          <p className={`text-[15px] ${muted}`}>{clinicConfig.address.parkingNote}</p>
          <a
            href={clinicConfig.urls.googleMapsDirections}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversionEvent("directions_click", { ui_location: "visit_info" })}
            className={`inline-block border-b pb-0.5 text-[13px] uppercase tracking-[0.2em] ${strong} ${
              dark ? "border-secondary-light" : "border-secondary"
            }`}
          >
            Get directions
          </a>
        </div>
        <div className="space-y-3">
          <p className={head}>Contact</p>
          <p>
            <a
              href={clinicConfig.contact.phoneHref}
              onClick={() => trackConversionEvent("call_click", { ui_location: "visit_info" })}
              className={`font-heading text-2xl hover:underline ${strong}`}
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

      <div className="space-y-3">
        <p className={head}>Hours</p>
        <dl className="space-y-4 text-[15px]">
          {clinicConfig.hours.map((h) => (
            <div key={h.days} className={`border-b pb-4 ${dark ? "border-white/10" : "border-surface-sand"}`}>
              <dt className={`font-heading text-lg ${strong}`}>{h.days}</dt>
              <dd className={muted}>{h.isClosed ? "Closed" : h.hours}</dd>
            </div>
          ))}
        </dl>
        <p className={`pt-2 text-sm ${muted}`}>{clinicConfig.contact.emergencyNote}</p>
      </div>
    </div>
  );
}

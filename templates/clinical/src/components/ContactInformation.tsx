"use client";

import { MapPin, Phone, Clock, Mail, Car } from "lucide-react";
import { clinicConfig } from "@/content/clinicConfig";
import { trackConversionEvent } from "@/lib/analytics";

/** Address / contact / hours as one bordered panel with three columns. */
export function VisitInfo({ dark = false }: { dark?: boolean }) {
  const shell = dark ? "border-white/15 bg-white/5" : "border-surface-sand bg-white shadow-card";
  const muted = dark ? "text-white/75" : "text-charcoal-muted";
  const strong = dark ? "text-white" : "text-primary";
  const head = `flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-wider ${
    dark ? "text-secondary-light" : "text-secondary-dark"
  }`;

  return (
    <div className={`grid divide-y rounded-2xl border md:grid-cols-3 md:divide-x md:divide-y-0 ${shell} ${dark ? "divide-white/15" : "divide-surface-sand"}`}>
      <div className="space-y-3 p-7">
        <p className={head}>
          <MapPin className="h-4 w-4" aria-hidden="true" /> Address
        </p>
        <address className={`not-italic text-lg leading-relaxed ${strong}`}>
          {clinicConfig.name}
          <br />
          {clinicConfig.address.fullFormatted}
        </address>
        <p className={`flex gap-2 text-[15px] ${muted}`}>
          <Car className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
          {clinicConfig.address.parkingNote}
        </p>
        <a
          href={clinicConfig.urls.googleMapsDirections}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversionEvent("directions_click", { ui_location: "visit_info" })}
          className={`inline-block text-[15px] font-semibold underline underline-offset-4 ${strong}`}
        >
          Get directions
        </a>
      </div>

      <div className="space-y-3 p-7">
        <p className={head}>
          <Phone className="h-4 w-4" aria-hidden="true" /> Contact
        </p>
        <p>
          <a
            href={clinicConfig.contact.phoneHref}
            onClick={() => trackConversionEvent("call_click", { ui_location: "visit_info" })}
            className={`font-heading text-2xl font-extrabold hover:underline ${strong}`}
          >
            {clinicConfig.contact.phoneDisplay}
          </a>
        </p>
        <p className={`flex items-center gap-2 text-[15px] ${muted}`}>
          <Mail className="h-4 w-4" aria-hidden="true" />
          <a href={`mailto:${clinicConfig.contact.email}`} className="hover:underline">
            {clinicConfig.contact.email}
          </a>
        </p>
        <p className={`rounded-lg p-3 text-sm ${dark ? "bg-white/10 text-white/85" : "bg-secondary-subtle text-charcoal"}`}>
          {clinicConfig.contact.emergencyNote}
        </p>
      </div>

      <div className="space-y-3 p-7">
        <p className={head}>
          <Clock className="h-4 w-4" aria-hidden="true" /> Hours
        </p>
        <dl className="space-y-3 text-[15px]">
          {clinicConfig.hours.map((h) => (
            <div key={h.days} className="flex justify-between gap-6">
              <dt className={`font-medium ${strong}`}>{h.days}</dt>
              <dd className={`text-right ${muted}`}>{h.isClosed ? "Closed" : h.hours}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

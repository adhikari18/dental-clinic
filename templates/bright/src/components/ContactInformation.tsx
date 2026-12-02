"use client";

import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { clinicConfig } from "@/content/clinicConfig";
import { trackConversionEvent } from "@/lib/analytics";

/** Address, contact and hours as three friendly cards. */
export function VisitInfo({ dark = false }: { dark?: boolean }) {
  const card = dark ? "bg-white/10 text-white" : "bg-white shadow-card border border-surface-sand";
  const muted = dark ? "text-white/80" : "text-charcoal-muted";
  const strong = dark ? "text-white" : "text-primary-dark";
  const bubble = "flex h-12 w-12 items-center justify-center rounded-2xl";

  return (
    <div className="grid gap-5 md:grid-cols-3">
      <div className={`space-y-3 rounded-3xl p-7 ${card}`}>
        <span className={`${bubble} bg-coral-subtle text-coral-dark`}>
          <MapPin className="h-6 w-6" aria-hidden="true" />
        </span>
        <h3 className={`font-heading text-xl font-extrabold ${strong}`}>Address</h3>
        <address className={`not-italic text-base leading-relaxed ${strong}`}>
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
          className={`inline-block font-heading text-[15px] font-extrabold underline underline-offset-4 ${strong}`}
        >
          Get directions
        </a>
      </div>

      <div className={`space-y-3 rounded-3xl p-7 ${card}`}>
        <span className={`${bubble} bg-mint-subtle text-mint-dark`}>
          <Phone className="h-6 w-6" aria-hidden="true" />
        </span>
        <h3 className={`font-heading text-xl font-extrabold ${strong}`}>Contact</h3>
        <p className="text-lg">
          <a
            href={clinicConfig.contact.phoneHref}
            onClick={() => trackConversionEvent("call_click", { ui_location: "visit_info" })}
            className={`font-heading font-extrabold hover:underline ${strong}`}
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
        <p className={`text-sm ${muted}`}>{clinicConfig.contact.emergencyNote}</p>
      </div>

      <div className={`space-y-3 rounded-3xl p-7 ${card}`}>
        <span className={`${bubble} bg-secondary-subtle text-secondary-dark`}>
          <Clock className="h-6 w-6" aria-hidden="true" />
        </span>
        <h3 className={`font-heading text-xl font-extrabold ${strong}`}>Hours</h3>
        <dl className="space-y-3 text-[15px]">
          {clinicConfig.hours.map((h) => (
            <div key={h.days}>
              <dt className={`font-semibold ${strong}`}>{h.days}</dt>
              <dd className={muted}>{h.isClosed ? "Closed" : h.hours}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

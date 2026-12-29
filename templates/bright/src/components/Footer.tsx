import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { clinicConfig } from "@/content/clinicConfig";
import { patientNavLinks } from "@/content/patientTools";
import { allOfferedServices } from "@/content/services";

const a = "text-white/80 hover:text-white hover:underline";

export function Footer() {
  return (
    <footer className="relative bg-primary-dark pb-28 text-white/80 lg:pb-0">
      {/* Wave divider */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        className="absolute -top-[39px] left-0 h-[40px] w-full fill-primary-dark"
      >
        <path d="M0 60V30c120-20 240-30 360-24s240 28 360 30 240-16 360-24 240 0 360 18v30z" />
      </svg>
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="space-y-5 md:col-span-5">
            <p className="font-heading text-2xl font-extrabold text-white">{clinicConfig.name}</p>
            <p className="max-w-sm text-[15px]">{clinicConfig.tagline} for kids, adults and seniors in {clinicConfig.cityState}.</p>
            <address className="space-y-2 text-[15px] not-italic">
              <p className="flex gap-2">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                {clinicConfig.address.fullFormatted}
              </p>
              <p className="flex gap-2">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                <a href={clinicConfig.contact.phoneHref} className="font-bold text-white hover:underline">
                  {clinicConfig.contact.phoneDisplay}
                </a>
              </p>
              <p className="flex gap-2">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                <a href={`mailto:${clinicConfig.contact.email}`} className={a}>
                  {clinicConfig.contact.email}
                </a>
              </p>
            </address>
            <ul className="space-y-1 rounded-2xl bg-white/5 p-4 text-sm">
              {clinicConfig.hours.map((h) => (
                <li key={h.days} className="flex justify-between gap-4">
                  <span className="text-white">{h.days}</span>
                  <span className="text-right">{h.isClosed ? "Closed" : h.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="mb-4 font-heading text-lg font-extrabold text-secondary">Services</p>
            <ul className="space-y-2.5 text-[15px]">
              {allOfferedServices.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className={a}>
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="font-bold text-white underline underline-offset-4">
                  All services
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="mb-4 font-heading text-lg font-extrabold text-secondary">Practice</p>
            <ul className="space-y-2.5 text-[15px]">
              <li><Link href="/about" className={a}>About</Link></li>
              <li><Link href="/new-patients" className={a}>New Patients</Link></li>
              <li><Link href="/insurance-financing" className={a}>Insurance</Link></li>
              <li><Link href="/reviews" className={a}>Reviews</Link></li>
              {patientNavLinks.map((l) => (
                <li key={l.href}><Link href={l.href} className={a}>{l.label}</Link></li>
              ))}
              <li><Link href="/faq" className={a}>FAQ</Link></li>
              <li><Link href="/contact" className={a}>Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/15 pt-8 text-sm sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {clinicConfig.legalName}</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className={a}>Privacy</Link>
            <Link href="/accessibility" className={a}>Accessibility</Link>
            <Link href="/terms" className={a}>Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { clinicConfig } from "@/content/clinicConfig";
import { patientNavLinks } from "@/content/patientTools";
import { allOfferedServices } from "@/content/services";

const col = "space-y-3 text-[15px]";
const a = "text-surface-sand hover:text-white";

export function Footer() {
  return (
    <footer className="bg-primary-dark pb-28 text-surface-sand lg:pb-0">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="space-y-5 md:col-span-5">
            <p className="font-heading text-2xl font-semibold text-white">
              {clinicConfig.name}
            </p>
            <address className="space-y-1 text-[15px] not-italic">
              <p>{clinicConfig.address.fullFormatted}</p>
              <p>
                <a href={clinicConfig.contact.phoneHref} className="text-white hover:underline">
                  {clinicConfig.contact.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={`mailto:${clinicConfig.contact.email}`} className={a}>
                  {clinicConfig.contact.email}
                </a>
              </p>
            </address>
            <ul className="space-y-1 text-sm">
              {clinicConfig.hours.map((h) => (
                <li key={h.days}>
                  {h.days}: {h.isClosed ? "Closed" : h.hours}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-secondary-light">
              Services
            </p>
            <ul className={col}>
              {allOfferedServices.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className={a}>
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="text-white underline underline-offset-4">
                  All services
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-secondary-light">
              Practice
            </p>
            <ul className={col}>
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

        <div className="mt-16 flex flex-col gap-3 border-t border-white/15 pt-8 text-sm sm:flex-row sm:justify-between">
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

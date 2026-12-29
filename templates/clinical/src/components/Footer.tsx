import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { clinicConfig } from "@/content/clinicConfig";
import { patientNavLinks } from "@/content/patientTools";
import { allOfferedServices } from "@/content/services";

const a = "text-white/75 hover:text-white";
const head = "mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-secondary-light";

export function Footer() {
  const half = Math.ceil(Math.min(allOfferedServices.length, 10) / 2);
  const services = allOfferedServices.slice(0, 10);
  return (
    <footer className="bg-primary-dark pb-28 text-white/75 lg:pb-0">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="space-y-5 md:col-span-4">
            <p className="font-heading text-xl font-extrabold text-white">{clinicConfig.name}</p>
            <address className="space-y-3 text-[15px] not-italic">
              <p className="flex gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                {clinicConfig.address.fullFormatted}
              </p>
              <p className="flex gap-3">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                <a href={clinicConfig.contact.phoneHref} className="font-semibold text-white hover:underline">
                  {clinicConfig.contact.phoneDisplay}
                </a>
              </p>
              <p className="flex gap-3">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                <a href={`mailto:${clinicConfig.contact.email}`} className={a}>
                  {clinicConfig.contact.email}
                </a>
              </p>
            </address>
          </div>

          <div className="md:col-span-5">
            <p className={head}>Services</p>
            <div className="grid grid-cols-2 gap-x-6">
              {[services.slice(0, half), services.slice(half)].map((col, i) => (
                <ul key={i} className="space-y-2.5 text-[15px]">
                  {col.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`} className={a}>
                        {s.shortTitle}
                      </Link>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
            <Link href="/services" className="mt-4 inline-block text-[15px] font-semibold text-white underline underline-offset-4">
              All services
            </Link>
          </div>

          <div className="md:col-span-3">
            <p className={head}>Office hours</p>
            <dl className="space-y-3 text-sm">
              {clinicConfig.hours.map((h) => (
                <div key={h.days}>
                  <dt className="font-semibold text-white">{h.days}</dt>
                  <dd>{h.isClosed ? "Closed" : h.hours}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <nav aria-label="Footer" className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-8 text-[15px]">
          <Link href="/about" className={a}>About</Link>
          <Link href="/new-patients" className={a}>New Patients</Link>
          <Link href="/insurance-financing" className={a}>Insurance</Link>
          <Link href="/reviews" className={a}>Reviews</Link>
          {patientNavLinks.map((l) => (
            <Link key={l.href} href={l.href} className={a}>{l.label}</Link>
          ))}
          <Link href="/faq" className={a}>FAQ</Link>
          <Link href="/contact" className={a}>Contact</Link>
        </nav>

        <div className="mt-8 flex flex-col gap-3 text-sm sm:flex-row sm:justify-between">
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

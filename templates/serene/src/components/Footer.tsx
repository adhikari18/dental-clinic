import Link from "next/link";
import { clinicConfig } from "@/content/clinicConfig";
import { patientNavLinks } from "@/content/patientTools";
import { allOfferedServices } from "@/content/services";

const a = "text-white/70 transition-colors hover:text-secondary-light";
const head = "mb-5 text-[12px] uppercase tracking-[0.26em] text-secondary-light";

export function Footer() {
  return (
    <footer className="bg-primary-dark pb-28 text-white/70 lg:pb-0">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-10">
        <div className="text-center">
          <p className="font-heading text-3xl text-white sm:text-4xl">{clinicConfig.name}</p>
          <p className="mt-3 text-[13px] uppercase tracking-[0.26em] text-secondary-light">{clinicConfig.tagline}</p>
        </div>

        <div className="mt-16 grid gap-12 border-t border-white/10 pt-14 text-[15px] md:grid-cols-4">
          <div>
            <p className={head}>Visit</p>
            <address className="space-y-2 not-italic">
              <p>{clinicConfig.address.fullFormatted}</p>
              <p>
                <a href={clinicConfig.contact.phoneHref} className="text-white hover:text-secondary-light">
                  {clinicConfig.contact.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={`mailto:${clinicConfig.contact.email}`} className={a}>
                  {clinicConfig.contact.email}
                </a>
              </p>
            </address>
          </div>
          <div>
            <p className={head}>Hours</p>
            <ul className="space-y-2">
              {clinicConfig.hours.map((h) => (
                <li key={h.days}>
                  <span className="block text-white">{h.days}</span>
                  {h.isClosed ? "Closed" : h.hours}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={head}>Treatments</p>
            <ul className="space-y-2">
              {allOfferedServices.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className={a}>
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="text-white underline underline-offset-4">
                  All treatments
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className={head}>Practice</p>
            <ul className="space-y-2">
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

        <div className="mt-16 flex flex-col items-center gap-4 border-t border-white/10 pt-8 text-sm sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {clinicConfig.legalName}</p>
          <div className="flex gap-8">
            <Link href="/privacy-policy" className={a}>Privacy</Link>
            <Link href="/accessibility" className={a}>Accessibility</Link>
            <Link href="/terms" className={a}>Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
